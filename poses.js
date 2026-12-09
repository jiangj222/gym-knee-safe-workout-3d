/* Analytical IK & Kinematic Pose Engine for 21 Knee-Safe & No-Mat Exercises
 * Coordinate system: Right-handed Y-up (+Y up, +Z forward, +X mannequin's left)
 */
window.WORKOUT_POSES = (function () {
  "use strict";

  var SEG = {
    thigh: 0.41,
    shin: 0.40,
    ankleH: 0.06,
    footLen: 0.15,
    pelvisToWaist: 0.15,
    waistToChest: 0.24,
    chestToNeck: 0.10,
    neckToHead: 0.14,
    shoulderHalf: 0.165,
    hipHalf: 0.105,
    upperArm: 0.27,
    forearm: 0.24
  };

  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }
  function vlen(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) {
    var l = vlen(a);
    return l > 1e-6 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 1, 0];
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerp3(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function smooth(t) {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeCycle(t) {
    t = clamp(t, 0, 1);
    if (t <= 0.12) return 0;
    if (t < 0.46) return smooth((t - 0.12) / 0.34);
    if (t <= 0.60) return 1;
    if (t < 0.94) return 1 - smooth((t - 0.60) / 0.34);
    return 0;
  }

  function rotAroundAxis(vec, axis, angle) {
    var u = unit(axis);
    var c = Math.cos(angle);
    var s = Math.sin(angle);
    var d = dot(u, vec);
    var cr = cross(u, vec);
    return [
      vec[0] * c + cr[0] * s + u[0] * d * (1 - c),
      vec[1] * c + cr[1] * s + u[1] * d * (1 - c),
      vec[2] * c + cr[2] * s + u[2] * d * (1 - c)
    ];
  }

  function rotateBasis(basis, axis, angle) {
    if (Math.abs(angle) < 1e-6) return basis;
    return {
      left: unit(rotAroundAxis(basis.left, axis, angle)),
      up: unit(rotAroundAxis(basis.up, axis, angle)),
      fwd: unit(rotAroundAxis(basis.fwd, axis, angle))
    };
  }

  function solveTwoBoneIK(root, target, len1, len2, poleDir) {
    var diff = sub(target, root);
    var d = vlen(diff);
    var minD = Math.abs(len1 - len2) + 0.015;
    var maxD = len1 + len2 - 0.004;
    var cd = clamp(d, minD, maxD);
    var dir = d > 1e-5 ? mul(diff, 1 / d) : [0, -1, 0];

    var proj = sub(poleDir, mul(dir, dot(poleDir, dir)));
    if (vlen(proj) < 1e-4) {
      var fb = Math.abs(dir[1]) < 0.85 ? [0, 1, 0] : [0, 0, 1];
      proj = sub(fb, mul(dir, dot(fb, dir)));
    }
    var perp = unit(proj);

    var cosA = clamp((len1 * len1 + cd * cd - len2 * len2) / (2 * len1 * cd), -0.999, 0.999);
    var sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    var mid = add(root, add(mul(dir, len1 * cosA), mul(perp, len1 * sinA)));
    var end = d > maxD ? add(root, mul(dir, cd)) : target;
    return { mid: mid, end: end };
  }

  function buildBodyFrame(opts) {
    var pelvis = opts.pelvis || [0, 0.87, 0];
    var pitch = opts.pitch || 0;
    var yaw = opts.yaw || 0;
    var roll = opts.roll || 0;
    var spineFlex = opts.spineFlex || 0;
    var twist = opts.twist || 0;
    var headPitch = opts.headPitch || 0;
    var shrugL = opts.shrugL || 0;
    var shrugR = opts.shrugR || 0;
    var protract = opts.protract || 0;

    var base = { left: [1, 0, 0], up: [0, 1, 0], fwd: [0, 0, 1] };
    base = rotateBasis(base, [0, 1, 0], yaw);
    base = rotateBasis(base, base.left, pitch);
    base = rotateBasis(base, base.fwd, -roll);

    var waist = add(pelvis, mul(base.up, SEG.pelvisToWaist));

    var upper = rotateBasis(base, base.left, spineFlex);
    upper = rotateBasis(upper, upper.up, twist);

    var chest = add(waist, mul(upper.up, SEG.waistToChest));
    var neckBase = add(chest, mul(upper.up, SEG.chestToNeck));

    var headB = rotateBasis(upper, upper.left, headPitch);
    var head = add(neckBase, mul(headB.up, SEG.neckToHead));
    var ponytail = add(head, add(mul(headB.fwd, -0.10), mul(headB.up, 0.02)));

    var lHip = add(pelvis, mul(base.left, SEG.hipHalf));
    var rHip = add(pelvis, mul(base.left, -SEG.hipHalf));

    var shOffsetFwd = mul(upper.fwd, protract);
    var lShoulder = add(
      add(chest, mul(upper.up, 0.05 + shrugL)),
      add(mul(upper.left, SEG.shoulderHalf), shOffsetFwd)
    );
    var rShoulder = add(
      add(chest, mul(upper.up, 0.05 + shrugR)),
      add(mul(upper.left, -SEG.shoulderHalf), shOffsetFwd)
    );

    return {
      base: base,
      upper: upper,
      headB: headB,
      joints: {
        pelvis: pelvis,
        waist: waist,
        chest: chest,
        neck: neckBase,
        head: head,
        ponytail: ponytail,
        lHip: lHip,
        rHip: rHip,
        lShoulder: lShoulder,
        rShoulder: rShoulder
      }
    };
  }

  function applyLegs(joints, lFootPos, rFootPos, lToeDir, rToeDir, lPole, rPole, lHeelLift, rHeelLift) {
    var lAnkle = [lFootPos[0], lFootPos[1] + SEG.ankleH + (lHeelLift || 0), lFootPos[2]];
    var rAnkle = [rFootPos[0], rFootPos[1] + SEG.ankleH + (rHeelLift || 0), rFootPos[2]];
    var lIK = solveTwoBoneIK(joints.lHip, lAnkle, SEG.thigh, SEG.shin, lPole);
    var rIK = solveTwoBoneIK(joints.rHip, rAnkle, SEG.thigh, SEG.shin, rPole);

    joints.lKnee = lIK.mid;
    joints.lAnkle = lIK.end;
    joints.rKnee = rIK.mid;
    joints.rAnkle = rIK.end;

    var lDir = unit([lToeDir[0], 0, lToeDir[2]]);
    var rDir = unit([rToeDir[0], 0, rToeDir[2]]);
    joints.lToe = add([lIK.end[0], Math.max(0.02, lFootPos[1] + 0.02), lIK.end[2]], mul(lDir, SEG.footLen));
    joints.rToe = add([rIK.end[0], Math.max(0.02, rFootPos[1] + 0.02), rIK.end[2]], mul(rDir, SEG.footLen));
    joints.lFoot = lerp3(joints.lAnkle, joints.lToe, 0.55);
    joints.rFoot = lerp3(joints.rAnkle, joints.rToe, 0.55);
  }

  function applyArms(joints, lTarget, rTarget, lPole, rPole) {
    var lIK = solveTwoBoneIK(joints.lShoulder, lTarget, SEG.upperArm, SEG.forearm, lPole);
    var rIK = solveTwoBoneIK(joints.rShoulder, rTarget, SEG.upperArm, SEG.forearm, rPole);
    joints.lElbow = lIK.mid;
    joints.lHand = lIK.end;
    joints.rElbow = rIK.mid;
    joints.rHand = rIK.end;
  }

  function makeDumbbellAt(handPos, axisVec, heavy) {
    return {
      pos: handPos,
      axis: unit(axisVec),
      radius: heavy ? 0.062 : 0.048,
      width: heavy ? 0.21 : 0.17,
      heavy: !!heavy
    };
  }

  var GENERATORS = {
    // 1. 坐姿伸膝直腿抬高
    "seated-slr": function (t, variant, fault) {
      var p = easeCycle(t);
      var isLeftLift = variant === "left";
      var sign = isLeftLift ? 1 : -1; // -1 default = right leg lifts
      var kneeBend = fault === "knee_bend";
      var slouch = fault === "slouch_back";

      var f = buildBodyFrame({
        pelvis: [0, 0.48, -0.14],
        pitch: slouch ? -0.45 : -0.22,
        spineFlex: slouch ? 0.36 : 0.02,
        headPitch: slouch ? 0.32 : 0.12
      });
      var j = f.joints;

      // Hands brace on flat bench behind hips
      applyArms(j, [0.21, 0.41, -0.20], [-0.21, 0.41, -0.20], [0.25, 0.1, -0.9], [-0.25, 0.1, -0.9]);

      var restFoot = [-0.14 * sign, 0, 0.24];
      var liftAnkleStart = [0.13 * sign, 0.07, 0.63];
      var liftAnkleEnd = kneeBend
        ? [0.13 * sign, 0.38, 0.44]
        : [0.13 * sign, 0.42, 0.65];
      var liftAnklePos = lerp3(liftAnkleStart, liftAnkleEnd, p);

      var restAnkle = [restFoot[0], 0.06, restFoot[2]];
      var restIK = solveTwoBoneIK(sign > 0 ? j.rHip : j.lHip, restAnkle, SEG.thigh, SEG.shin, [-0.1 * sign, 0.4, 0.9]);
      var liftPole = kneeBend ? [0.1 * sign, 0.95, 0.15] : [0.05 * sign, 0.12, 0.98];
      var liftIK = solveTwoBoneIK(sign > 0 ? j.lHip : j.rHip, liftAnklePos, SEG.thigh, SEG.shin, liftPole);

      if (sign > 0) {
        j.lKnee = liftIK.mid; j.lAnkle = liftIK.end;
        j.rKnee = restIK.mid; j.rAnkle = restIK.end;
        j.lToe = add(j.lAnkle, [0, 0.12, 0.07]);
        j.rToe = [j.rAnkle[0], 0.02, j.rAnkle[2] + SEG.footLen];
      } else {
        j.rKnee = liftIK.mid; j.rAnkle = liftIK.end;
        j.lKnee = restIK.mid; j.lAnkle = restIK.end;
        j.rToe = add(j.rAnkle, [0, 0.12, 0.07]);
        j.lToe = [j.lAnkle[0], 0.02, j.lAnkle[2] + SEG.footLen];
      }
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      return {
        joints: j,
        props: {
          bench: { type: "flat", pos: [0, 0, -0.22], yaw: Math.PI / 2 }
        },
        cables: [],
        faultJoints: kneeBend ? [sign > 0 ? "lKnee" : "rKnee"] : (slouch ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.52, 0.12]
      };
    },

    // 2. 坐姿器械髋外展
    "seated-hip-abduction": function (t, variant, fault) {
      var rawP = easeCycle(t);
      var fast = fault === "fast_slam";
      var p = fast ? Math.pow(rawP, 0.65) : rawP;
      var isLean = variant === "lean";
      var swing = fault === "torso_swing";

      var pitch = swing ? lerp(-0.18, 0.36, p) : (isLean ? 0.32 : -0.08);
      var f = buildBodyFrame({
        pelvis: [0, 0.49, -0.04],
        pitch: pitch,
        headPitch: isLean ? -0.14 : 0.04
      });
      var j = f.joints;

      var ang = lerp(fast ? 0.05 : 0.12, 0.66, p);
      var R = 0.45;
      var lFoot = [0.105 + R * Math.sin(ang), 0.06, -0.04 + R * Math.cos(ang)];
      var rFoot = [-0.105 - R * Math.sin(ang), 0.06, -0.04 + R * Math.cos(ang)];
      applyLegs(
        j, lFoot, rFoot,
        [0.12 * Math.sin(ang), 0, 1], [-0.12 * Math.sin(ang), 0, 1],
        [Math.sin(ang), 0.45, Math.cos(ang)], [-Math.sin(ang), 0.45, Math.cos(ang)]
      );

      if (isLean) {
        applyArms(j, [0.18, 0.72, 0.44], [-0.18, 0.72, 0.44], [0.45, -0.3, -0.4], [-0.45, -0.3, -0.4]);
      } else {
        applyArms(j, [0.27, 0.48, 0.04], [-0.27, 0.48, 0.04], [0.45, -0.2, -0.6], [-0.45, -0.2, -0.6]);
      }

      return {
        joints: j,
        props: {
          hipMachine: {
            mode: "abduction",
            ang: ang,
            lKnee: j.lKnee,
            rKnee: j.rKnee,
            lFoot: j.lFoot,
            rFoot: j.rFoot
          }
        },
        cables: [],
        faultJoints: swing ? ["waist", "chest"] : (fast ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.62, 0.18]
      };
    },

    // 3. 坐姿器械髋内收
    "seated-hip-adduction": function (t, variant, fault) {
      var rawP = easeCycle(t);
      var fast = fault === "fast_slam";
      var p = fast ? Math.pow(rawP, 0.65) : rawP;
      var round = fault === "rounded_back";

      var f = buildBodyFrame({
        pelvis: [0, 0.49, -0.04],
        pitch: round ? 0.24 : -0.08,
        spineFlex: round ? 0.38 : 0,
        headPitch: round ? 0.42 : 0.02
      });
      var j = f.joints;

      var ang = lerp(0.66, fast ? 0.05 : 0.12, p);
      var R = 0.45;
      var lFoot = [0.105 + R * Math.sin(ang), 0.06, -0.04 + R * Math.cos(ang)];
      var rFoot = [-0.105 - R * Math.sin(ang), 0.06, -0.04 + R * Math.cos(ang)];
      applyLegs(
        j, lFoot, rFoot,
        [0.12 * Math.sin(ang), 0, 1], [-0.12 * Math.sin(ang), 0, 1],
        [Math.sin(ang), 0.45, Math.cos(ang)], [-Math.sin(ang), 0.45, Math.cos(ang)]
      );

      applyArms(j, [0.27, 0.48, 0.04], [-0.27, 0.48, 0.04], [0.45, -0.2, -0.6], [-0.45, -0.2, -0.6]);

      return {
        joints: j,
        props: {
          hipMachine: {
            mode: "adduction",
            ang: ang,
            lKnee: j.lKnee,
            rKnee: j.rKnee,
            lFoot: j.lFoot,
            rFoot: j.rFoot
          }
        },
        cables: [],
        faultJoints: round ? ["chest", "waist", "head"] : (fast ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.62, 0.18]
      };
    },

    // 4. 轻哑铃罗马尼亚硬拉
    "db-rdl": function (t, variant, fault) {
      var p = easeCycle(t);
      var tooKnee = fault === "too_much_knee";
      var round = fault === "rounded_back";
      var py = lerp(0.87, tooKnee ? 0.62 : 0.77, p);
      var pz = lerp(0, tooKnee ? -0.10 : -0.17, p);
      var pitch = lerp(0.05, round ? 1.32 : (tooKnee ? 0.78 : 1.15), p);
      var flex = round ? lerp(0.05, 0.42, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        spineFlex: flex,
        headPitch: round ? 0.15 : -pitch * 0.55
      });
      var j = f.joints;

      applyLegs(
        j, [0.12, 0, 0.02], [-0.12, 0, 0.02],
        [0.08, 0, 1], [-0.08, 0, 1],
        [0.08, 0.15, 0.98], [-0.08, 0.15, 0.98]
      );

      var shMidY = (j.lShoulder[1] + j.rShoulder[1]) * 0.5;
      var shMidZ = (j.lShoulder[2] + j.rShoulder[2]) * 0.5;
      var hangY = Math.max(0.24, shMidY - 0.47);
      var hangZ = lerp(0.11, round ? shMidZ + 0.12 : 0.12, p);
      applyArms(j, [0.15, hangY, hangZ], [-0.15, hangY, hangZ], [0.3, 0, -0.5], [-0.3, 0, -0.5]);

      return {
        joints: j,
        props: {
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, 0.12], false),
            makeDumbbellAt(j.rHand, [1, 0, -0.12], false)
          ]
        },
        cables: [],
        faultJoints: round ? ["waist", "chest", "head"] : (tooKnee ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.72, 0]
      };
    },

    // 5-NEW. 挂片式分动高位下拉机 (免搬凳)
    "plate-lat-pulldown": function (t, variant, fault) {
      var p = easeCycle(t);
      var isNeutral = variant === "neutral";
      var shrug = fault === "shrug";
      var lean = fault === "lean_back";

      var pitch = lean ? lerp(-0.10, -0.52, p) : lerp(-0.08, -0.16, p);
      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.48, 0.02],
        pitch: pitch,
        headPitch: 0.06,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.15, 0, 0.34], [-0.15, 0, 0.34],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.15, 0.4, 0.9], [-0.15, 0.4, 0.9]
      );

      var topX = isNeutral ? 0.21 : 0.36;
      var botX = isNeutral ? 0.20 : 0.32;
      var handStart = [topX, j.chest[1] + 0.54, isNeutral ? 0.28 : 0.24];
      var handEnd = [botX, j.chest[1] + (shrug ? 0.22 : 0.10), 0.16];
      var lTarget = lerp3(handStart, handEnd, p);
      var rTarget = [-lTarget[0], lTarget[1], lTarget[2]];
      applyArms(j, lTarget, rTarget, [0.78, -0.22, -0.35], [-0.78, -0.22, -0.35]);

      return {
        joints: j,
        props: {
          plateLatMachine: { lHand: j.lHand, rHand: j.rHand, p: p }
        },
        cables: [],
        faultJoints: shrug ? ["lShoulder", "rShoulder", "neck"] : (lean ? ["waist", "chest"] : []),
        cameraTarget: [0, 1.02, 0.24]
      };
    },

    // 6-NEW. 挂片式坐姿胸托划船机 (免搬凳)
    "plate-chest-row": function (t, variant, fault) {
      var p = easeCycle(t);
      var isHigh = variant === "high_grip";
      var chestOff = fault === "chest_off";
      var shrug = fault === "shrug";

      var pitch = chestOff ? lerp(0.16, -0.34, p) : 0.18;
      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.49, -0.02],
        pitch: pitch,
        headPitch: -0.08,
        shrugL: shRise,
        shrugR: shRise,
        protract: lerp(0.03, -0.02, p)
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0.02, 0.38], [-0.16, 0.02, 0.38],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.16, 0.35, 0.92], [-0.16, 0.35, 0.92]
      );

      var lStart = [isHigh ? 0.32 : 0.24, isHigh ? 0.94 : 0.82, 0.50];
      var lEnd = [isHigh ? 0.38 : 0.26, isHigh ? 0.90 : 0.72, 0.08];
      var lTarget = lerp3(lStart, lEnd, p);
      var rTarget = [-lTarget[0], lTarget[1], lTarget[2]];
      var lPole = [isHigh ? 0.90 : 0.45, isHigh ? 0.10 : -0.35, -0.65];
      var rPole = [-lPole[0], lPole[1], lPole[2]];
      applyArms(j, lTarget, rTarget, lPole, rPole);

      return {
        joints: j,
        props: {
          plateRowMachine: { lHand: j.lHand, rHand: j.rHand, p: p, isHigh: isHigh }
        },
        cables: [],
        faultJoints: chestOff ? ["chest", "waist"] : (shrug ? ["lShoulder", "rShoulder"] : []),
        cameraTarget: [0, 0.80, 0.24]
      };
    },

    // 5. 坐姿高位下拉
    "lat-pulldown": function (t, variant, fault) {
      var p = easeCycle(t);
      var shrug = fault === "shrug";
      var lean = fault === "lean_back";

      var pitch = lean ? lerp(-0.15, -0.62, p) : lerp(-0.14, -0.22, p);
      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.48, 0.05],
        pitch: pitch,
        headPitch: 0.08,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.15, 0, 0.36], [-0.15, 0, 0.36],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.15, 0.4, 0.9], [-0.15, 0.4, 0.9]
      );

      var barTop = add(j.chest, [0, 0.56, 0.06]);
      var barLow = add(j.chest, [0, shrug ? 0.25 : 0.14, 0.10]);
      var barMid = lerp3(barTop, barLow, p);
      applyArms(j, [0.33, barMid[1], barMid[2]], [-0.33, barMid[1], barMid[2]], [0.85, -0.15, -0.25], [-0.85, -0.15, -0.25]);

      var pulleyPos = [0, 1.92, 0.22];
      return {
        joints: j,
        props: {
          cableTower: { type: "lat", pos: [0, 0, 0.48], pulleyPos: pulleyPos, seatPos: [0, 0, 0.02] }
        },
        cables: [
          { from: pulleyPos, to: barMid, handle: "latbar", handleDir: [1, 0, 0], gripWidth: 0.72 }
        ],
        faultJoints: shrug ? ["lShoulder", "rShoulder", "neck"] : (lean ? ["waist", "chest"] : []),
        cameraTarget: [0, 1.0, 0.18]
      };
    },

    // 6. 坐姿绳索划船
    "seated-cable-row": function (t, variant, fault) {
      var p = easeCycle(t);
      var round = fault === "rounded_back";
      var swing = fault === "swing_back";

      var pitch = swing ? lerp(0.18, -0.45, p) : lerp(0.06, -0.05, p);
      var flex = round ? lerp(0.32, 0.14, p) : lerp(0.04, -0.04, p);

      var f = buildBodyFrame({
        pelvis: [0, 0.42, -0.10],
        pitch: pitch,
        spineFlex: flex,
        headPitch: round ? 0.22 : 0.04,
        protract: lerp(0.04, -0.02, p)
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0.16, 0.65], [-0.13, 0.16, 0.65],
        [0, 1, 0.4], [0, 1, 0.4],
        [0.12, 0.9, 0.25], [-0.12, 0.9, 0.25]
      );

      var handStart = add(j.chest, [0, -0.07, 0.46]);
      var handEnd = add(j.waist, [0, 0.05, 0.18]);
      var handMid = lerp3(handStart, handEnd, p);
      applyArms(j, [0.06, handMid[1], handMid[2]], [-0.06, handMid[1], handMid[2]], [0.55, -0.35, -0.55], [-0.55, -0.35, -0.55]);

      var pulleyPos = [0, 0.56, 0.92];
      return {
        joints: j,
        props: {
          cableTower: { type: "row", pos: [0, 0, 0.98], pulleyPos: pulleyPos, seatPos: [0, 0, -0.12] }
        },
        cables: [
          { from: pulleyPos, to: handMid, handle: "vbar", handleDir: [0, 1, 0], gripWidth: 0.14 }
        ],
        faultJoints: round ? ["waist", "chest"] : (swing ? ["waist", "pelvis"] : []),
        cameraTarget: [0, 0.72, 0.28]
      };
    },

    // 7. 单臂哑铃支撑划船
    "one-arm-db-row": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRight = variant === "right";
      var sign = isRight ? -1 : 1;
      var twistFault = fault === "torso_twist";
      var shrugFault = fault === "shrug";

      var twist = twistFault ? lerp(0, 0.46 * sign, p) : lerp(0, 0.08 * sign, p);
      var shrugVal = shrugFault ? lerp(0, 0.065, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.78, -0.20],
        pitch: 1.25,
        twist: twist,
        headPitch: -0.95,
        shrugL: sign > 0 ? shrugVal : 0,
        shrugR: sign < 0 ? shrugVal : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.18, 0, isRight ? -0.14 : -0.28], [-0.18, 0, isRight ? -0.28 : -0.14],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.18, 0.15, 0.95], [-0.18, 0.15, 0.95]
      );

      var supTarget = [isRight ? 0.14 : -0.14, 0.40, 0.36];
      var rowStart = [0.20 * sign, 0.34, 0.18];
      var rowEnd = [0.21 * sign, shrugFault ? 0.76 : 0.70, shrugFault ? 0.20 : 0.04];
      var rowTarget = lerp3(rowStart, rowEnd, p);

      if (sign > 0) {
        applyArms(j, rowTarget, supTarget, [0.55, 0.35, -0.65], [-0.25, 0.2, -0.6]);
      } else {
        applyArms(j, supTarget, rowTarget, [0.25, 0.2, -0.6], [-0.55, 0.35, -0.65]);
      }

      var rowHand = sign > 0 ? j.lHand : j.rHand;
      return {
        joints: j,
        props: {
          bench: { type: "flat", pos: [0, 0, 0.52], yaw: Math.PI / 2 },
          dumbbells: [makeDumbbellAt(rowHand, [0, 0, 1], false)]
        },
        cables: [],
        faultJoints: twistFault ? ["chest", "waist"] : (shrugFault ? [sign > 0 ? "lShoulder" : "rShoulder"] : []),
        cameraTarget: [0, 0.65, 0.10]
      };
    },

    // 8. 绳索面拉
    "cable-face-pull": function (t, variant, fault) {
      var p = easeCycle(t);
      var shrug = fault === "shrug";
      var lean = fault === "lean_back";

      var pitch = lean ? lerp(-0.04, -0.38, p) : 0.03;
      var shRise = shrug ? lerp(0.01, 0.07, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, -0.20],
        pitch: pitch,
        headPitch: -pitch * 0.6,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, -0.06], [-0.14, 0, -0.34],
        [0, 0, 1], [0, 0, 1],
        [0.12, 0.15, 0.98], [-0.12, 0.15, 0.98]
      );

      var faceZ = j.head[2] + 0.06;
      var faceY = j.head[1] - 0.01;
      var ropeStart = [0, 1.38, 0.32];
      var ropeEnd = [0, shrug ? faceY - 0.10 : faceY, faceZ];
      var ropeMid = lerp3(ropeStart, ropeEnd, p);

      var spread = lerp(0.07, 0.24, p);
      applyArms(j, [spread, ropeMid[1], ropeMid[2]], [-spread, ropeMid[1], ropeMid[2]],
        [0.85, shrug ? -0.45 : -0.08, -0.2], [-0.85, shrug ? -0.45 : -0.08, -0.2]);

      var pulleyPos = [0, 1.40, 0.82];
      return {
        joints: j,
        props: {
          cableTower: { type: "mid", pos: [0, 0, 0.88], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: ropeMid, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (lean ? ["waist", "chest"] : []),
        cameraTarget: [0, 1.05, 0.15]
      };
    },

    // 9. 坐姿哑铃交替弯举
    "seated-db-curl": function (t, variant, fault) {
      var p = easeCycle(t);
      var lean = fault === "lean_back";
      var fwdElbow = fault === "elbow_forward";

      var pitch = lean ? lerp(-0.14, 0.14, p) : -0.14;
      var f = buildBodyFrame({
        pelvis: [0, 0.46, 0.06],
        pitch: pitch,
        headPitch: 0.08
      });
      var j = f.joints;

      applyLegs(
        j, [0.15, 0, 0.42], [-0.15, 0, 0.42],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.15, 0.35, 0.92], [-0.15, 0.35, 0.92]
      );

      var elFwd = fwdElbow ? lerp(0.03, 0.18, p) : 0.02;
      var lRest = [j.lShoulder[0] + 0.04, j.lShoulder[1] - 0.48, j.lShoulder[2] + 0.04];
      var lPeak = [j.lShoulder[0] + 0.02, j.lShoulder[1] - 0.02 + (fwdElbow ? 0.07 : 0), j.lShoulder[2] + 0.22 + elFwd];
      var rRest = [j.rShoulder[0] - 0.04, j.rShoulder[1] - 0.48, j.rShoulder[2] + 0.04];

      applyArms(j, lerp3(lRest, lPeak, p), rRest, [0.22, -0.25, -0.75 + elFwd * 2], [-0.22, -0.2, -0.8]);

      return {
        joints: j,
        props: {
          bench: { type: "upright", pos: [0, 0, -0.12], yaw: 0, backrestAngle: 1.36 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, 0], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: lean ? ["waist", "chest"] : (fwdElbow ? ["lElbow"] : []),
        cameraTarget: [0, 0.72, 0.10]
      };
    },

    // 10. 龙门架站姿帕洛夫推举 (抗旋核心)
    "cable-pallof-press": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightPull = variant === "right";
      var sign = isRightPull ? -1 : 1; // +1 = tower on -X pulling left/right
      var twistFault = fault === "torso_twist";
      var shrugFault = fault === "shrug";

      var twist = twistFault ? lerp(0, -0.45 * sign, p) : 0;
      var shRise = shrugFault ? lerp(0.02, 0.07, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.03,
        twist: twist,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0, 0.02], [-0.16, 0, 0.02],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.14, 0.15, 0.98], [-0.14, 0.15, 0.98]
      );

      var driftX = twistFault ? lerp(0, -0.22 * sign, p) : 0;
      var handMid = [driftX, 1.14 + (shrugFault ? 0.04 : 0), lerp(0.22, 0.56, p)];
      applyArms(
        j,
        [handMid[0] + 0.03, handMid[1], handMid[2]],
        [handMid[0] - 0.03, handMid[1], handMid[2]],
        [0.45, -0.25, -0.5],
        [-0.45, -0.25, -0.5]
      );

      var pulleyPos = [-0.56 * sign, 1.14, 0.14];
      return {
        joints: j,
        props: {
          cableTower: { type: "mid", sideAxis: "x", pos: [-0.66 * sign, 0, 0.14], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: handMid, handle: "vbar", handleDir: [0, 1, 0], gripWidth: 0.12 }
        ],
        faultJoints: twistFault ? ["waist", "chest", "lHand"] : (shrugFault ? ["lShoulder", "rShoulder"] : []),
        cameraTarget: [0, 0.92, 0.12]
      };
    },

    // 11. 龙门架站姿高位卷腹
    "standing-cable-crunch": function (t, variant, fault) {
      var p = easeCycle(t);
      var flat = fault === "hip_hinge";
      var armPull = fault === "arm_pull";

      var pitch = flat ? lerp(0.05, 0.78, p) : lerp(0.04, 0.30, p);
      var flex = flat ? 0.02 : lerp(0.04, 0.66, p);

      var f = buildBodyFrame({
        pelvis: [0, 0.87, -0.10],
        pitch: pitch,
        spineFlex: flex,
        headPitch: flat ? 0.20 : 0.25
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, -0.06], [-0.14, 0, -0.14],
        [0.04, 0, 1], [-0.04, 0, 1],
        [0.12, 0.15, 0.98], [-0.12, 0.15, 0.98]
      );

      var handDrop = armPull ? lerp(0, -0.26, p) : 0;
      var lHand = add(j.head, [0.11, -0.02 + handDrop, 0.08 + (armPull ? 0.08 * p : 0)]);
      var rHand = add(j.head, [-0.11, -0.02 + handDrop, 0.08 + (armPull ? 0.08 * p : 0)]);
      applyArms(j, lHand, rHand, [0.3, -0.3, 0.9], [-0.3, -0.3, 0.9]);

      var pulleyPos = [0, 1.92, -0.44];
      var ropeCenter = lerp3(j.lHand, j.rHand, 0.5);
      return {
        joints: j,
        props: {
          cableTower: { type: "high", pos: [0, 0, -0.52], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: ropeCenter, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: flat ? ["waist", "pelvis"] : (armPull ? ["lHand", "rHand", "lElbow"] : []),
        cameraTarget: [0, 1.02, -0.08]
      };
    },

    // 12. 龙门架站姿斜向伐木
    "cable-woodchop": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightHigh = variant === "right";
      var sign = isRightHigh ? -1 : 1; // +1 = high pulley on -X (mannequin right), chopping down to +X (left)
      var armBend = fault === "arm_bend";
      var kneeTwist = fault === "knee_twist";

      var twist = armBend ? 0 : lerp(-0.24 * sign, 0.42 * sign, p);
      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: lerp(0.04, 0.12, p),
        twist: twist
      });
      var j = f.joints;

      var kPoleL = kneeTwist ? [-0.22, 0.20, 0.95] : [0.14, 0.15, 0.98];
      var kPoleR = kneeTwist ? [0.22, 0.20, 0.95] : [-0.14, 0.15, 0.98];
      applyLegs(
        j, [0.18, 0, 0.02], [-0.18, 0, 0.02],
        [0.08, 0, 1], [-0.08, 0, 1],
        kPoleL, kPoleR
      );

      var startMid = [-0.30 * sign, 1.44, 0.22];
      var endMid = armBend ? [0.02 * sign, 1.02, 0.18] : [0.28 * sign, 0.72, 0.32];
      var mid = lerp3(startMid, endMid, p);
      applyArms(
        j,
        [mid[0] + 0.03, mid[1], mid[2]],
        [mid[0] - 0.03, mid[1], mid[2]],
        [0.45, -0.2, -0.5],
        [-0.45, -0.2, -0.5]
      );

      var pulleyPos = [-0.58 * sign, 1.72, 0.10];
      return {
        joints: j,
        props: {
          cableTower: { type: "high", sideAxis: "x", pos: [-0.68 * sign, 0, 0.10], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: mid, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: armBend ? ["lElbow", "rElbow"] : (kneeTwist ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.96, 0.12]
      };
    },

    // 13. 站姿控腹慢提膝 (护膝温和版)
    "standing-knee-march": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRight = variant === "right";
      var sign = isRight ? -1 : 1;
      var leanBack = fault === "lean_back";
      var fastSwing = fault === "fast_swing";

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: leanBack ? lerp(0.02, -0.26, p) : 0.03,
        headPitch: leanBack ? 0.18 : 0
      });
      var j = f.joints;

      var supFoot = [-0.12 * sign, 0, 0];
      var liftFootStart = [0.12 * sign, 0, 0.02];
      var liftFootEnd = [0.12 * sign, fastSwing ? 0.44 : 0.25, fastSwing ? 0.32 : 0.24];
      var liftFoot = lerp3(liftFootStart, liftFootEnd, p);

      if (sign > 0) {
        applyLegs(j, liftFoot, supFoot, [0, 0, 1], [0, 0, 1], [0.10, 0.3, 0.95], [-0.10, 0.15, 0.98]);
      } else {
        applyLegs(j, supFoot, liftFoot, [0, 0, 1], [0, 0, 1], [0.10, 0.15, 0.98], [-0.10, 0.3, 0.95]);
      }

      applyArms(j, [0.22, 0.90, 0.02], [-0.22, 0.90, 0.02], [0.5, -0.1, -0.6], [-0.5, -0.1, -0.6]);

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: leanBack ? ["chest", "waist"] : (fastSwing ? [sign > 0 ? "lKnee" : "rKnee"] : []),
        cameraTarget: [0, 0.86, 0.04]
      };
    },

    // 14. 上斜哑铃推举
    "incline-db-press": function (t, variant, fault) {
      var p = easeCycle(t);
      var flare = fault === "elbow_flare";
      var arch = fault === "arch_back";

      var f = buildBodyFrame({
        pelvis: [0, 0.46, 0.06],
        pitch: -0.96,
        spineFlex: arch ? lerp(-0.08, -0.32, p) : 0.02,
        headPitch: 0.38
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0, 0.44], [-0.16, 0, 0.44],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.16, 0.35, 0.92], [-0.16, 0.35, 0.92]
      );

      var shMid = lerp3(j.lShoulder, j.rShoulder, 0.5);
      var hy = lerp(shMid[1] + 0.46, shMid[1] + 0.14, p);
      var hx = lerp(0.14, flare ? 0.33 : 0.25, p);
      var hz = lerp(shMid[2] + 0.14, shMid[2] + (flare ? 0.06 : 0.13), p);
      var poleZ = flare ? 0.12 : -0.35;
      applyArms(j, [hx, hy, hz], [-hx, hy, hz], [0.85, -0.35, poleZ], [-0.85, -0.35, poleZ]);

      return {
        joints: j,
        props: {
          bench: { type: "incline", pos: [0, 0, -0.18], yaw: 0, backrestAngle: 0.56 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, flare ? 0 : -0.25], false),
            makeDumbbellAt(j.rHand, [1, 0, flare ? 0 : 0.25], false)
          ]
        },
        cables: [],
        faultJoints: flare ? ["lElbow", "rElbow", "lShoulder"] : (arch ? ["waist"] : []),
        cameraTarget: [0, 0.68, 0.05]
      };
    },

    // 15. 坐姿哑铃肩推
    "seated-db-press": function (t, variant, fault) {
      var p = easeCycle(t);
      var arch = fault === "arch_back";
      var shrug = fault === "shrug";

      var f = buildBodyFrame({
        pelvis: [0, 0.46, 0.06],
        pitch: -0.16,
        spineFlex: arch ? lerp(-0.04, -0.32, p) : 0,
        headPitch: 0.08,
        shrugL: shrug ? lerp(0.01, 0.065, p) : 0,
        shrugR: shrug ? lerp(0.01, 0.065, p) : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0, 0.42], [-0.16, 0, 0.42],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.16, 0.35, 0.92], [-0.16, 0.35, 0.92]
      );

      var shMid = lerp3(j.lShoulder, j.rShoulder, 0.5);
      var hy = lerp(shMid[1] + 0.11, shMid[1] + 0.48, p);
      var hx = lerp(0.28, 0.14, p);
      var hz = shMid[2] + 0.08;
      applyArms(j, [hx, hy, hz], [-hx, hy, hz], [0.8, -0.35, 0.3], [-0.8, -0.35, 0.3]);

      return {
        joints: j,
        props: {
          bench: { type: "upright", pos: [0, 0, -0.12], yaw: 0, backrestAngle: 1.36 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, -0.15], false),
            makeDumbbellAt(j.rHand, [1, 0, 0.15], false)
          ]
        },
        cables: [],
        faultJoints: arch ? ["waist", "chest"] : (shrug ? ["lShoulder", "rShoulder"] : []),
        cameraTarget: [0, 0.86, 0.06]
      };
    },

    // 16. 坐姿哑铃侧平举
    "seated-lateral-raise": function (t, variant, fault) {
      var p = easeCycle(t);
      var shrug = fault === "shrug";
      var swing = fault === "body_swing";

      var pitch = swing ? lerp(0.22, -0.18, p) : 0.06;
      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.48, -0.06],
        pitch: pitch,
        headPitch: -pitch * 0.4,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, 0.34], [-0.14, 0, 0.34],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.14, 0.35, 0.92], [-0.14, 0.35, 0.92]
      );

      var targetY = lerp(j.lShoulder[1] - 0.45, j.lShoulder[1] + (shrug ? 0.09 : -0.03), p);
      var targetX = lerp(0.26, 0.62, p);
      var targetZ = lerp(0.02, 0.14, p);
      applyArms(j, [targetX, targetY, targetZ], [-targetX, targetY, targetZ], [0.2, -0.1, -0.9], [-0.2, -0.1, -0.9]);

      return {
        joints: j,
        props: {
          bench: { type: "flat", pos: [0, 0, -0.08], yaw: Math.PI / 2 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [0, 0, 1], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (swing ? ["waist", "pelvis"] : []),
        cameraTarget: [0, 0.72, 0.02]
      };
    },

    // 17. 龙门架绳索下压
    "cable-tricep-pushdown": function (t, variant, fault) {
      var p = easeCycle(t);
      var drift = fault === "elbow_drift";
      var hunch = fault === "hunch_chest";

      var f = buildBodyFrame({
        pelvis: [0, 0.87, -0.10],
        pitch: hunch ? lerp(0.14, 0.42, p) : 0.12,
        spineFlex: hunch ? lerp(0.08, 0.30, p) : 0,
        headPitch: -0.08
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, -0.02], [-0.13, 0, -0.18],
        [0, 0, 1], [0, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var lElb = add(j.lShoulder, [0.02, -0.26, drift ? lerp(0.16, -0.06, p) : 0.04]);
      var rElb = add(j.rShoulder, [-0.02, -0.26, drift ? lerp(0.16, -0.06, p) : 0.04]);
      var lStart = add(lElb, [-0.06, 0.07, 0.21]);
      var rStart = add(rElb, [0.06, 0.07, 0.21]);
      var lEnd = add(lElb, [0.04, -0.23, 0.05]);
      var rEnd = add(rElb, [-0.04, -0.23, 0.05]);

      applyArms(j, lerp3(lStart, lEnd, p), lerp3(rStart, rEnd, p), [0.15, -0.2, -0.95], [-0.15, -0.2, -0.95]);
      if (!drift) {
        j.lElbow = lElb;
        j.rElbow = rElb;
      }

      var pulleyPos = [0, 1.92, 0.44];
      var ropeCenter = lerp3(j.lHand, j.rHand, 0.5);
      return {
        joints: j,
        props: {
          cableTower: { type: "high", pos: [0, 0, 0.52], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: ropeCenter, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: drift ? ["lElbow", "rElbow"] : (hunch ? ["chest", "waist"] : []),
        cameraTarget: [0, 0.96, 0.08]
      };
    },

    // 18. 坐姿器械髋外展 (周五变式)
    "seated-hip-abduction-fri": function (t, variant, fault) {
      return GENERATORS["seated-hip-abduction"](t, variant, fault);
    },

    // 19. 龙门架站姿绳索后踢
    "cable-kickback": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightKick = variant === "right";
      var sign = isRightKick ? -1 : 1;
      var arch = fault === "arch_back";
      var twistFault = fault === "pelvis_twist";

      var f = buildBodyFrame({
        pelvis: [0, 0.85, -0.12],
        pitch: 0.42,
        spineFlex: arch ? lerp(0, -0.35, p) : 0,
        yaw: twistFault ? lerp(0, 0.34 * sign, p) : 0,
        headPitch: -0.25
      });
      var j = f.joints;

      applyArms(j, [0.16, 1.12, 0.34], [-0.16, 1.12, 0.34], [0.35, -0.25, -0.5], [-0.35, -0.25, -0.5]);

      var standFoot = [-0.13 * sign, 0, -0.08];
      var kickStart = [0.13 * sign, 0.03, -0.02];
      var kickEnd = [0.22 * sign, arch ? 0.56 : 0.40, arch ? -0.82 : -0.74];
      var kickFoot = lerp3(kickStart, kickEnd, p);

      if (sign > 0) {
        applyLegs(j, kickFoot, standFoot, [0.1, 0, 1], [0, 0, 1], [0.15, 0.1, 0.98], [-0.10, 0.15, 0.98]);
      } else {
        applyLegs(j, standFoot, kickFoot, [0, 0, 1], [-0.1, 0, 1], [0.10, 0.15, 0.98], [-0.15, 0.1, 0.98]);
      }

      var kickAnkle = sign > 0 ? j.lAnkle : j.rAnkle;
      var pulleyPos = [0, 0.14, 0.42];
      return {
        joints: j,
        props: {
          cableTower: { type: "low", pos: [0, 0, 0.44], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: kickAnkle, handle: "strap" }
        ],
        faultJoints: arch ? ["waist", "pelvis"] : (twistFault ? ["pelvis"] : []),
        cameraTarget: [0, 0.72, 0]
      };
    },

    // 20. 单哑铃髋铰链摆荡 (温和版)
    "db-swing": function (t, variant, fault) {
      var p = easeCycle(t);
      var armLift = fault === "arm_lift";
      var round = fault === "rounded_back";

      var py = lerp(0.75, 0.87, p);
      var pz = lerp(-0.18, 0.02, p);
      var pitch = lerp(round ? 1.15 : 0.98, armLift ? 0.34 : 0.04, p);
      var flex = round ? lerp(0.38, 0.08, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        spineFlex: flex,
        headPitch: -pitch * 0.55
      });
      var j = f.joints;

      applyLegs(
        j, [0.18, 0, 0.02], [-0.18, 0, 0.02],
        [0.18, 0, 1], [-0.18, 0, 1],
        [0.18, 0.2, 0.95], [-0.18, 0.2, 0.95]
      );

      var shMid = lerp3(j.lShoulder, j.rShoulder, 0.5);
      var bellBack = [0, 0.45, -0.22];
      var bellFront = armLift
        ? [0, shMid[1] + 0.16, shMid[2] + 0.35]
        : [0, shMid[1] - 0.04, shMid[2] + 0.49];
      var bellPos = lerp3(bellBack, bellFront, p);
      applyArms(j, [bellPos[0] + 0.05, bellPos[1], bellPos[2]], [bellPos[0] - 0.05, bellPos[1], bellPos[2]], [0.25, -0.35, -0.5], [-0.25, -0.35, -0.5]);

      return {
        joints: j,
        props: {
          dumbbells: [{ pos: [bellPos[0], bellPos[1] - 0.06, bellPos[2]], axis: f.upper.up, radius: 0.060, width: 0.21, heavy: false }]
        },
        cables: [],
        faultJoints: armLift ? ["lShoulder", "rShoulder", "lElbow"] : (round ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.78, 0.04]
      };
    },

    // 21. 单侧哑铃负重保持
    "suitcase-hold": function (t, variant, fault) {
      var p = Math.sin(t * Math.PI * 2) * 0.5 + 0.5;
      var isRightHold = variant === "right";
      var sign = isRightHold ? -1 : 1;
      var sideLean = fault === "side_lean";
      var shrugFault = fault === "shrug";

      var roll = sideLean ? lerp(0.14, 0.24, p) * sign : 0;
      var shrugVal = shrugFault ? lerp(0.03, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.02,
        roll: roll,
        shrugL: sign > 0 ? shrugVal : 0,
        shrugR: sign < 0 ? shrugVal : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var lFree = [j.lShoulder[0] + 0.05, j.lShoulder[1] - 0.48, j.lShoulder[2] + 0.02];
      var rFree = [j.rShoulder[0] - 0.05, j.rShoulder[1] - 0.48, j.rShoulder[2] + 0.02];
      var holdOffset = shrugFault ? 0.09 : 0;

      var lHand = sign > 0 ? [j.lShoulder[0] + 0.08, j.lShoulder[1] - 0.49 + holdOffset, j.lShoulder[2] + 0.02] : lFree;
      var rHand = sign < 0 ? [j.rShoulder[0] - 0.08, j.rShoulder[1] - 0.49 + holdOffset, j.rShoulder[2] + 0.02] : rFree;
      applyArms(j, lHand, rHand, [0.25, 0, -0.7], [-0.25, 0, -0.7]);

      var bellHand = sign > 0 ? j.lHand : j.rHand;
      return {
        joints: j,
        props: {
          dumbbells: [makeDumbbellAt(bellHand, [0, 0, 1], true)]
        },
        cables: [],
        faultJoints: sideLean ? ["waist", "lShoulder", "rShoulder"] : (shrugFault ? [sign > 0 ? "lShoulder" : "rShoulder"] : []),
        cameraTarget: [0, 0.88, 0]
      };
    },

    // W-A. 坐姿踝泵勾绷脚 (周一 / 周五热身)
    "warmup-ankle-pump": function (t, variant, fault) {
      var isAlternate = variant !== "both";
      var kneeBend = fault === "knee_bend";
      var slouch = fault === "slouch";

      var rFlex;
      if (t < 0.12) {
        rFlex = 0.35;
      } else if (t < 0.46) {
        rFlex = lerp(0.35, 1.0, smooth((t - 0.12) / 0.34));
      } else if (t <= 0.60) {
        rFlex = 1.0;
      } else if (t < 0.77) {
        rFlex = lerp(1.0, 0.0, smooth((t - 0.60) / 0.17));
      } else if (t <= 0.85) {
        rFlex = 0.0;
      } else {
        rFlex = lerp(0.0, 0.35, smooth((t - 0.85) / 0.15));
      }
      var lFlex = isAlternate ? (1 - rFlex) : rFlex;

      var f = buildBodyFrame({
        pelvis: [0, 0.48, -0.14],
        pitch: slouch ? -0.40 : -0.16,
        spineFlex: slouch ? 0.36 : 0.02,
        headPitch: slouch ? 0.34 : 0.10
      });
      var j = f.joints;

      applyArms(j, [0.21, 0.41, -0.20], [-0.21, 0.41, -0.20], [0.25, 0.1, -0.9], [-0.25, 0.1, -0.9]);

      var lAnkleTarget = kneeBend
        ? [0.13, lerp(0.08, 0.25, lFlex), lerp(0.63, 0.43, lFlex)]
        : [0.13, 0.08, 0.63];
      var rAnkleTarget = kneeBend
        ? [-0.13, lerp(0.08, 0.25, rFlex), lerp(0.63, 0.43, rFlex)]
        : [-0.13, 0.08, 0.63];

      var lIK = solveTwoBoneIK(j.lHip, lAnkleTarget, SEG.thigh, SEG.shin, kneeBend ? [0.05, 0.95, 0.2] : [0.04, 0.15, 0.98]);
      var rIK = solveTwoBoneIK(j.rHip, rAnkleTarget, SEG.thigh, SEG.shin, kneeBend ? [-0.05, 0.95, 0.2] : [-0.04, 0.15, 0.98]);
      j.lKnee = lIK.mid; j.lAnkle = lIK.end;
      j.rKnee = rIK.mid; j.rAnkle = rIK.end;

      function toeFor(ank, fl) {
        var dorsi = add(ank, [0, 0.145, 0.025]);
        var plantar = [ank[0], Math.max(0.025, ank[1] - 0.03), ank[2] + 0.155];
        return lerp3(plantar, dorsi, fl);
      }
      j.lToe = toeFor(j.lAnkle, lFlex);
      j.rToe = toeFor(j.rAnkle, rFlex);
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      return {
        joints: j,
        props: {
          bench: { type: "flat", pos: [0, 0, -0.22], yaw: Math.PI / 2 }
        },
        cables: [],
        faultJoints: kneeBend ? ["lKnee", "rKnee"] : (slouch ? ["waist", "chest", "head"] : []),
        cameraTarget: [0, 0.48, 0.18]
      };
    },

    // W-B. 扶架站姿画圈开髋 (周一热身)
    "warmup-hip-circles": function (t, variant, fault) {
      var isLeft = variant === "left";
      var sign = isLeft ? 1 : -1; // -1 = right leg circles
      var trunkLean = fault === "trunk_lean";
      var kneeSnap = fault === "knee_snap";

      var u = clamp((t - 0.08) / 0.84, 0, 1);
      var a = u * Math.PI * 2;
      var openAmt = (1 - Math.cos(a)) * 0.5;
      var sweep = Math.sin(a); // +1 forward, -1 back

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.03,
        roll: trunkLean ? (-0.28 * sign * openAmt) : 0
      });
      var j = f.joints;

      // Support hand holds nearby machine upright, other hand rests gently on hip
      var supportHand = [-0.38 * sign, 1.02, 0.08];
      var hipHand = [0.18 * sign, 0.88, 0.03];
      if (sign > 0) {
        applyArms(j, hipHand, supportHand, [0.4, -0.1, -0.6], [-0.3, -0.1, -0.5]);
      } else {
        applyArms(j, supportHand, hipHand, [0.3, -0.1, -0.5], [-0.4, -0.1, -0.6]);
      }

      var standFoot = [-0.12 * sign, 0, 0.02];
      var activeHip = sign > 0 ? j.lHip : j.rHip;
      var rawAnkle = [
        activeHip[0] + (kneeSnap ? 0.16 : 0.24) * sign * openAmt,
        0.09 + (kneeSnap ? 0.42 : 0.20) * openAmt,
        activeHip[2] + (kneeSnap ? 0.28 : 0.24) * sweep
      ];
      var diff = sub(rawAnkle, activeHip);
      var maxReach = SEG.thigh + SEG.shin - 0.02;
      if (vlen(diff) > maxReach) {
        rawAnkle = add(activeHip, mul(unit(diff), maxReach));
      }
      var activeIK = solveTwoBoneIK(
        activeHip, rawAnkle, SEG.thigh, SEG.shin,
        [0.45 * sign * openAmt, kneeSnap ? 0.92 : 0.52, kneeSnap ? 0.85 : 0.72]
      );

      var standAnkle = [standFoot[0], SEG.ankleH, standFoot[2]];
      var standHip = sign > 0 ? j.rHip : j.lHip;
      var standIK = solveTwoBoneIK(standHip, standAnkle, SEG.thigh, SEG.shin, [-0.08 * sign, 0.15, 0.98]);

      if (sign > 0) {
        j.lKnee = activeIK.mid; j.lAnkle = activeIK.end;
        j.rKnee = standIK.mid; j.rAnkle = standIK.end;
        j.lToe = add(j.lAnkle, [0.06 * openAmt, -0.04, 0.13]);
        j.rToe = [j.rAnkle[0], 0.02, j.rAnkle[2] + SEG.footLen];
      } else {
        j.rKnee = activeIK.mid; j.rAnkle = activeIK.end;
        j.lKnee = standIK.mid; j.lAnkle = standIK.end;
        j.rToe = add(j.rAnkle, [-0.06 * openAmt, -0.04, 0.13]);
        j.lToe = [j.lAnkle[0], 0.02, j.lAnkle[2] + SEG.footLen];
      }
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      return {
        joints: j,
        props: {
          cableTower: { type: "mid", sideAxis: "x", pos: [-0.46 * sign, 0, 0.08], pulleyPos: [-0.38 * sign, 1.02, 0.08] }
        },
        cables: [],
        faultJoints: trunkLean ? ["waist", "chest"] : (kneeSnap ? [sign > 0 ? "lKnee" : "rKnee"] : []),
        cameraTarget: [0, 0.84, 0.04]
      };
    },

    // W-C. 站姿空手肩袖外旋 (周二 / 周四热身)
    "warmup-shoulder-er": function (t, variant, fault) {
      var p = easeCycle(t);
      var elbowFlare = fault === "elbow_flare";
      var shrug = fault === "shrug";
      var shRise = shrug ? lerp(0.015, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.02,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var lElbDir = unit([elbowFlare ? lerp(0.14, 0.72, p) : 0.10, -0.96, 0.08]);
      var rElbDir = unit([elbowFlare ? -lerp(0.14, 0.72, p) : -0.10, -0.96, 0.08]);
      var lElb = add(j.lShoulder, mul(lElbDir, SEG.upperArm));
      var rElb = add(j.rShoulder, mul(rElbDir, SEG.upperArm));

      var ang = lerp(0.08, elbowFlare ? 1.15 : 0.98, p);
      var lForeDir = unit([Math.sin(ang), 0.10, Math.cos(ang)]);
      var rForeDir = unit([-Math.sin(ang), 0.10, Math.cos(ang)]);
      j.lElbow = lElb;
      j.rElbow = rElb;
      j.lHand = add(lElb, mul(lForeDir, SEG.forearm));
      j.rHand = add(rElb, mul(rForeDir, SEG.forearm));

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (elbowFlare ? ["lElbow", "rElbow"] : []),
        cameraTarget: [0, 1.05, 0.06]
      };
    },

    // W-D. 站姿扩胸绕肩画圈 (周二热身)
    "warmup-arm-circles": function (t, variant, fault) {
      var shrug = fault === "shrug";
      var ribFlare = fault === "rib_flare";
      var arcPeak = Math.max(0, 1 - Math.abs(t - 0.50) * 3.0);
      var shPeak = Math.max(0, 1 - Math.abs(t - 0.34) * 3.5);

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.02,
        spineFlex: ribFlare ? (-0.28 * arcPeak) : 0,
        shrugL: shrug ? (0.072 * shPeak) : 0,
        shrugR: shrug ? (0.072 * shPeak) : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var stops = [
        [0.12, -0.96, 0.24],
        [0.24, 0.80, 0.52],
        [0.74, 0.28, -0.58],
        [0.42, -0.82, -0.24],
        [0.12, -0.96, 0.24]
      ];
      var segT = [0, 0.29, 0.53, 0.77, 1.0];
      var sIdx = 0;
      for (var k = 0; k < 4; k++) {
        if (t >= segT[k] && t <= segT[k + 1]) { sIdx = k; break; }
      }
      var local = smooth((t - segT[sIdx]) / Math.max(0.01, segT[sIdx + 1] - segT[sIdx]));
      var armDir = unit(lerp3(stops[sIdx], stops[sIdx + 1], local));
      var reach = SEG.upperArm + SEG.forearm - 0.015;
      var lTarget = add(j.lShoulder, mul([armDir[0], armDir[1], armDir[2]], reach));
      var rTarget = add(j.rShoulder, mul([-armDir[0], armDir[1], armDir[2]], reach));
      applyArms(j, lTarget, rTarget, [0.25, -0.25, -0.8], [-0.25, -0.25, -0.8]);

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (ribFlare ? ["waist", "chest"] : []),
        cameraTarget: [0, 1.05, 0]
      };
    },

    // W-E. 站姿抱臂胸椎旋转 (周三热身)
    "warmup-thoracic-twist": function (t, variant, fault) {
      var p = easeCycle(t);
      var sign = variant === "right" ? -1 : 1; // +1 twists left
      var hipTurn = fault === "hip_turn";
      var leanBack = fault === "lean_back";

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.02,
        yaw: hipTurn ? (0.52 * sign * p) : 0,
        spineFlex: leanBack ? (-0.28 * p) : 0,
        twist: hipTurn ? (0.20 * sign * p) : (0.64 * sign * p)
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0, 0.02], [-0.16, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.14, 0.15, 0.98], [-0.14, 0.15, 0.98]
      );

      var u = f.upper;
      var lHand = add(j.chest, add(mul(u.left, -0.07), add(mul(u.fwd, 0.16), mul(u.up, 0.01))));
      var rHand = add(j.chest, add(mul(u.left, 0.07), add(mul(u.fwd, 0.17), mul(u.up, 0.03))));
      var lPole = add(mul(u.left, 0.45), mul(u.fwd, 0.85));
      var rPole = add(mul(u.left, -0.45), mul(u.fwd, 0.85));
      applyArms(j, lHand, rHand, lPole, rPole);

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: hipTurn ? ["pelvis", "lKnee", "rKnee"] : (leanBack ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.96, 0]
      };
    },

    // W-F. 站姿叉腰收肋核心呼吸 (周三热身)
    "warmup-rib-breath": function (t, variant, fault) {
      var shrugIn = fault === "shrug_inhale";
      var archBack = fault === "arch_back";

      var inhaleAmt = Math.max(0, 1 - Math.abs(t - 0.29) * 3.8);
      var exhaleAmt = Math.max(0, 1 - Math.abs(t - 0.56) * 3.5);
      var shRise = shrugIn ? (0.070 * inhaleAmt) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.02,
        spineFlex: archBack ? -0.32 : (0.04 * exhaleAmt),
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, 0.02], [-0.14, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var ribExpand = 0.024 * inhaleAmt - 0.018 * exhaleAmt;
      var ribDrop = -0.020 * exhaleAmt;
      var lHand = add(j.waist, [0.145 + ribExpand, 0.07 + ribDrop, 0.065]);
      var rHand = add(j.waist, [-0.145 - ribExpand, 0.07 + ribDrop, 0.065]);
      applyArms(j, lHand, rHand, [0.55, 0, -0.7], [-0.55, 0, -0.7]);

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: shrugIn ? ["lShoulder", "rShoulder"] : (archBack ? ["waist", "pelvis"] : []),
        cameraTarget: [0, 1.02, 0.04]
      };
    },

    // W-G. 站姿空手 Y-T 举激活 (周四热身)
    "warmup-yt-raise": function (t, variant, fault) {
      var p = easeCycle(t);
      var isT = variant === "t_raise";
      var shrug = fault === "shrug";
      var arch = fault === "back_arch";

      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;
      var f = buildBodyFrame({
        pelvis: [0, 0.85, -0.04],
        pitch: arch ? lerp(0.24, -0.14, p) : 0.28,
        spineFlex: arch ? lerp(0, -0.32, p) : 0.02,
        headPitch: -0.18,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, 0.02], [-0.14, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var reach = SEG.upperArm + SEG.forearm - 0.015;
      var downDir = unit([0.14, -0.92, 0.34]);
      var upDir = isT ? unit([0.96, 0.12, 0.10]) : unit([0.66, 0.56, 0.48]);
      var armDir = unit(lerp3(downDir, upDir, p));
      var lTarget = add(j.lShoulder, mul([armDir[0], armDir[1], armDir[2]], reach));
      var rTarget = add(j.rShoulder, mul([-armDir[0], armDir[1], armDir[2]], reach));
      applyArms(j, lTarget, rTarget, [0.25, -0.2, -0.8], [-0.25, -0.2, -0.8]);

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (arch ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.96, 0.05]
      };
    },

    // W-H. 徒手扶髋早安式折髋 (周五热身)
    "warmup-hip-hinge": function (t, variant, fault) {
      var p = easeCycle(t);
      var tooKnee = fault === "knee_bend";
      var round = fault === "round_back";
      var py = lerp(0.87, tooKnee ? 0.63 : 0.78, p);
      var pz = lerp(0, tooKnee ? -0.08 : -0.18, p);
      var pitch = lerp(0.04, round ? 1.24 : (tooKnee ? 0.72 : 1.02), p);
      var flex = round ? lerp(0.04, 0.44, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        spineFlex: flex,
        headPitch: round ? 0.18 : -pitch * 0.52
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.08, 0.15, 0.98], [-0.08, 0.15, 0.98]
      );

      var creaseL = add(lerp3(j.lHip, j.waist, 0.30), mul(f.base.fwd, 0.06));
      var creaseR = add(lerp3(j.rHip, j.waist, 0.30), mul(f.base.fwd, 0.06));
      applyArms(j, creaseL, creaseR, [0.6, 0.1, -0.6], [-0.6, 0.1, -0.6]);

      return {
        joints: j,
        props: {},
        cables: [],
        faultJoints: round ? ["waist", "chest", "head"] : (tooKnee ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.74, -0.02]
      };
    },

    // HOME. 睡前床上仰卧直腿抬高 (居家 3 分钟护膝)
    "home-bed-slr": function (t, variant, fault) {
      var p = easeCycle(t);
      var isLeftLift = variant === "left";
      var sign = isLeftLift ? 1 : -1; // -1 default = right leg lifts
      var kneeBend = fault === "knee_bend";
      var liftHead = fault === "lift_head";

      var f = buildBodyFrame({
        pelvis: [0, 0.455, 0.06],
        pitch: -Math.PI / 2,
        spineFlex: liftHead ? lerp(0.08, 0.28, p) : 0.08,
        headPitch: liftHead ? lerp(0.14, 0.54, p) : 0.14
      });
      var j = f.joints;
      j.ponytail = add(j.head, [0, -0.012, -0.095]);

      applyArms(j, [0.27, 0.385, 0.08], [-0.27, 0.385, 0.08], [0.55, 0.35, -0.25], [-0.55, 0.35, -0.25]);

      var restHip = sign > 0 ? j.rHip : j.lHip;
      var liftHip = sign > 0 ? j.lHip : j.rHip;

      // Non-working leg bent with foot flat on mattress to protect lower back
      var restAnkle = [-0.13 * sign, 0.405, 0.56];
      var restIK = solveTwoBoneIK(restHip, restAnkle, SEG.thigh, SEG.shin, [-0.05 * sign, 1, 0.15]);

      // Working leg locked straight, lifting smoothly to ~40 deg (level with bent knee)
      var fullLen = SEG.thigh + SEG.shin - 0.008;
      var ang = lerp(0.04, 0.72, p);
      var reach = kneeBend ? fullLen * lerp(0.99, 0.78, p) : fullLen;
      var liftAnkle = [
        liftHip[0] + 0.02 * sign,
        liftHip[1] + reach * Math.sin(ang),
        liftHip[2] + reach * Math.cos(ang)
      ];
      var liftPole = kneeBend ? [0.04 * sign, 0.96, 0.15] : [0.02 * sign, 0.25, 0.95];
      var liftIK = solveTwoBoneIK(liftHip, liftAnkle, SEG.thigh, SEG.shin, liftPole);

      var legDir = unit(sub(liftIK.end, liftHip));
      var legUp = unit([0, legDir[2], -legDir[1]]);
      var liftToe = add(liftIK.end, add(mul(legUp, 0.14), mul(legDir, -0.02)));
      var restToe = [restAnkle[0], 0.372, restAnkle[2] + SEG.footLen];

      if (sign > 0) {
        j.lKnee = liftIK.mid; j.lAnkle = liftIK.end; j.lToe = liftToe;
        j.rKnee = restIK.mid; j.rAnkle = restIK.end; j.rToe = restToe;
      } else {
        j.rKnee = liftIK.mid; j.rAnkle = liftIK.end; j.rToe = liftToe;
        j.lKnee = restIK.mid; j.lAnkle = restIK.end; j.lToe = restToe;
      }
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      return {
        joints: j,
        props: {
          bed: true
        },
        cables: [],
        faultJoints: kneeBend ? [sign > 0 ? "lKnee" : "rKnee"] : (liftHead ? ["head", "neck", "waist"] : []),
        cameraTarget: [0, 0.48, 0.06]
      };
    },

    // HOME-2. 仰卧死虫式 Dead Bug (自家瑜伽垫马甲线)
    "home-dead-bug": function (t, variant, fault) {
      var p = easeCycle(t);
      var highLeg = variant === "high_leg";
      var arch = fault === "arch_back";
      var fastDrop = fault === "fast_drop";

      var f = buildBodyFrame({
        pelvis: [0, 0.12 + (arch ? 0.055 * p : 0), 0.10],
        pitch: -Math.PI / 2,
        spineFlex: arch ? (-0.22 * p) : 0.05,
        headPitch: 0.10
      });
      var j = f.joints;
      j.ponytail = add(j.head, [0, -0.012, -0.095]);

      // Right arm holds straight up to ceiling; left arm reaches overhead in sync with right leg
      var armReach = SEG.upperArm + SEG.forearm - 0.02;
      var armAng = lerp(0.05, 1.32, p);
      var lHand = [
        j.lShoulder[0],
        j.lShoulder[1] + armReach * Math.cos(armAng),
        j.lShoulder[2] - armReach * Math.sin(armAng)
      ];
      var rHand = [j.rShoulder[0], j.rShoulder[1] + armReach, j.rShoulder[2] + 0.02];
      applyArms(j, lHand, rHand, [0.15, -0.2, -0.8], [-0.15, -0.2, -0.8]);

      // Left leg stays bent at 90 deg tabletop (drops carelessly if fast_drop fault)
      var lAnkle = [0.11, fastDrop ? lerp(0.53, 0.30, p) : 0.53, 0.50];
      var lIK = solveTwoBoneIK(j.lHip, lAnkle, SEG.thigh, SEG.shin, [0.04, 0.98, -0.20]);

      // Right leg extends forward from tabletop
      var rStart = [-0.11, 0.53, 0.50];
      var rEnd = highLeg
        ? [-0.11, j.rHip[1] + 0.54, j.rHip[2] + 0.56]
        : [-0.11, arch ? 0.09 : 0.16, j.rHip[2] + 0.78];
      var rAnkle = lerp3(rStart, rEnd, p);
      var rIK = solveTwoBoneIK(j.rHip, rAnkle, SEG.thigh, SEG.shin, [-0.04, 0.98, -0.20]);

      j.lKnee = lIK.mid; j.lAnkle = lIK.end;
      j.rKnee = rIK.mid; j.rAnkle = rIK.end;
      j.lToe = add(j.lAnkle, [0, 0.145, 0.03]);
      j.rToe = add(j.rAnkle, [0, 0.145, lerp(0.03, -0.02, p)]);
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      return {
        joints: j,
        props: {
          homeMat: true
        },
        cables: [],
        faultJoints: arch ? ["waist", "pelvis"] : (fastDrop ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.28, 0.06]
      };
    },

    // HOME-3. 直腿肘撑平板支撑 Plank (自家瑜伽垫 · 严禁跪膝)
    "home-plank": function (t, variant, fault) {
      var isHigh = variant === "high";
      var sag = fault === "sag_hips";
      var pike = fault === "pike_hips";
      var b = Math.sin(t * Math.PI * 2) * 0.008;

      var pelvisY = isHigh ? 0.42 : 0.265;
      var pelvisZ = -0.04;
      var pitch = isHigh ? 1.32 : 1.42;
      var spineFlex = 0;

      if (sag) {
        pelvisY = 0.145 + b;
        pitch = 1.18;
        spineFlex = -0.28;
      } else if (pike) {
        pelvisY = 0.47 + b;
        pelvisZ = -0.08;
        pitch = 1.82;
      } else {
        pelvisY += b;
      }

      var f = buildBodyFrame({
        pelvis: [0, pelvisY, pelvisZ],
        pitch: pitch,
        spineFlex: spineFlex,
        headPitch: -0.22
      });
      var j = f.joints;
      j.ponytail = add(j.head, add(mul(f.headB.fwd, -0.095), mul(f.headB.up, -0.02)));

      if (isHigh) {
        applyArms(
          j,
          [0.165, 0.055, j.lShoulder[2] + 0.02],
          [-0.165, 0.055, j.rShoulder[2] + 0.02],
          [0.2, 0.1, -0.9],
          [-0.2, 0.1, -0.9]
        );
      } else {
        var lElbTarget = [0.16, 0.06, j.lShoulder[2] + 0.02];
        var rElbTarget = [-0.16, 0.06, j.rShoulder[2] + 0.02];
        j.lElbow = add(j.lShoulder, mul(unit(sub(lElbTarget, j.lShoulder)), SEG.upperArm));
        j.rElbow = add(j.rShoulder, mul(unit(sub(rElbTarget, j.rShoulder)), SEG.upperArm));
        if (j.lElbow[1] < 0.058) j.lElbow[1] = 0.058;
        if (j.rElbow[1] < 0.058) j.rElbow[1] = 0.058;
        j.lHand = add(j.lElbow, [-0.02, 0, SEG.forearm]);
        j.rHand = add(j.rElbow, [0.02, 0, SEG.forearm]);
      }

      var lAnkleTarget = pike
        ? [0.11, 0.13, -0.80]
        : (isHigh ? [0.11, 0.14, -0.79] : [0.11, 0.115, -0.825]);
      var rAnkleTarget = [-lAnkleTarget[0], lAnkleTarget[1], lAnkleTarget[2]];
      var lIK = solveTwoBoneIK(j.lHip, lAnkleTarget, SEG.thigh, SEG.shin, [0.03, 1, 0]);
      var rIK = solveTwoBoneIK(j.rHip, rAnkleTarget, SEG.thigh, SEG.shin, [-0.03, 1, 0]);

      j.lKnee = lIK.mid; j.lAnkle = lIK.end;
      j.rKnee = rIK.mid; j.rAnkle = rIK.end;
      j.lToe = [j.lAnkle[0], 0.042, j.lAnkle[2] + 0.06];
      j.rToe = [j.rAnkle[0], 0.042, j.rAnkle[2] + 0.06];
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      return {
        joints: j,
        props: {
          homeMat: true
        },
        cables: [],
        faultJoints: (sag || pike) ? ["pelvis", "waist"] : [],
        cameraTarget: [0, 0.28, -0.08]
      };
    },

    // HOME-4. 半程仰卧卷腹 (自家瑜伽垫上腹马甲线)
    "home-half-crunch": function (t, variant, fault) {
      var p = easeCycle(t);
      var neckPull = fault === "neck_pull";
      var fullSitup = fault === "full_situp";

      var f = buildBodyFrame({
        pelvis: [0, 0.12, 0.08],
        pitch: -Math.PI / 2 + (fullSitup ? lerp(0.02, 1.08, p) : 0.02),
        spineFlex: fullSitup ? lerp(0.05, 0.42, p) : (neckPull ? lerp(0.05, 0.18, p) : lerp(0.05, 0.58, p)),
        headPitch: neckPull ? lerp(0.10, 0.80, p) : lerp(0.10, 0.24, p)
      });
      var j = f.joints;
      j.ponytail = add(j.head, add(mul(f.headB.fwd, -0.095), mul(f.headB.up, -0.015)));

      var lAnkle = [0.13, 0.084, 0.56];
      var rAnkle = [-0.13, 0.084, 0.56];
      var lIK = solveTwoBoneIK(j.lHip, lAnkle, SEG.thigh, SEG.shin, [0.05, 1, 0.15]);
      var rIK = solveTwoBoneIK(j.rHip, rAnkle, SEG.thigh, SEG.shin, [-0.05, 1, 0.15]);
      j.lKnee = lIK.mid; j.lAnkle = lIK.end;
      j.rKnee = rIK.mid; j.rAnkle = rIK.end;
      j.lToe = [lAnkle[0], 0.048, lAnkle[2] + SEG.footLen];
      j.rToe = [rAnkle[0], 0.048, rAnkle[2] + SEG.footLen];
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.55);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.55);

      if (neckPull) {
        var lEar = add(j.head, [0.095, -0.01, -0.05]);
        var rEar = add(j.head, [-0.095, -0.01, -0.05]);
        applyArms(j, lEar, rEar, [0.7, 0.5, 0.2], [-0.7, 0.5, 0.2]);
      } else {
        var lStart = add(j.lHip, [0.06, 0.14, 0.14]);
        var rStart = add(j.rHip, [-0.06, 0.14, 0.14]);
        var lEnd = add(j.lKnee, [0.04, 0.03, fullSitup ? 0.06 : -0.03]);
        var rEnd = add(j.rKnee, [-0.04, 0.03, fullSitup ? 0.06 : -0.03]);
        applyArms(j, lerp3(lStart, lEnd, p), lerp3(rStart, rEnd, p), [0.35, -0.25, -0.6], [-0.35, -0.25, -0.6]);
      }

      return {
        joints: j,
        props: {
          homeMat: true
        },
        cables: [],
        faultJoints: neckPull ? ["head", "neck"] : (fullSitup ? ["waist", "pelvis"] : []),
        cameraTarget: [0, 0.26, 0.10]
      };
    }
  };

  GENERATORS["warmup-shoulder-er-thu"] = GENERATORS["warmup-shoulder-er"];
  GENERATORS["warmup-ankle-pump-fri"] = GENERATORS["warmup-ankle-pump"];

  function getPose(exerciseId, t, variant, fault) {
    var gen = GENERATORS[exerciseId] || GENERATORS["seated-slr"];
    return gen(clamp(t || 0, 0, 1), variant || "left", fault || "standard");
  }

  return {
    SEG: SEG,
    getPose: getPose,
    easeCycle: easeCycle
  };
})();
