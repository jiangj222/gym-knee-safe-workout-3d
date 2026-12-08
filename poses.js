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
    }
  };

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
