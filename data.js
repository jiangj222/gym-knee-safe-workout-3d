/* Five-Day Knee-Safe & Zero-Yoga-Mat Small-Gym Workout Data
 * Target profile: Female, 158 cm, 105 斤 (52.5 kg) -> 90 斤 (45 kg)
 * Knee care: Right anterior knee / patellar recovery — zero deep knee flexion, zero kneeling, zero mat lying.
 */
window.WORKOUT_DATA = (function () {
  "use strict";

  var DAYS = [
    {
      id: "mon",
      label: "周一",
      shortFocus: "护膝臀腿 A（坐姿零深蹲）",
      warmup: "坐姿踝泵勾绷脚 20 次 + 扶架站姿画圈开髋每侧 10 次（全程不躺垫子、0 压膝；如有自备筋膜球也可坐姿轻滚大腿前外侧肌肉，避开膝盖骨）",
      warmups: [
        {
          id: "warmup-ankle-pump",
          num: "W1",
          isWarmup: true,
          name: "坐姿踝泵勾绷脚",
          setsReps: "1 × 20次（交替）",
          restSec: 20,
          weight: "自重 · 平凳坐姿",
          equipment: "平凳坐姿 · 促进膝踝滑液循环与消胀唤醒（训前热身）",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.98, pitch: 0.26, zoom: 1.06 },
          muscles: ["quads"],
          muscleNote: "珊瑚色高亮大腿前侧唤醒区；脚踝温柔勾绷就像给膝关节「上润滑油」，零关节压力。",
          variants: [
            { id: "alternate", label: "双脚交替泵动" },
            { id: "both", label: "双脚同步勾绷" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "坐稳平凳前缘微伸双腿",
              desc: "坐在平凳前侧，双手扶稳凳边立直上身，双腿向前自然伸直、脚跟轻点地面（或微悬空 2 厘米），膝盖舒适放松不僵硬锁死。",
              breath: "自然平稳吸气",
              bullets: [
                "如果小腿够不到地面，让脚跟轻轻虚点或穿鞋底稳在前方即可。",
                "上半身不要含胸塌腰，先感受重心坐稳在坐骨上。"
              ],
              callouts: [
                { joint: "rFoot", text: "双腿自然前伸，脚踝放松", dx: 96, dy: 16 },
                { joint: "lKnee", text: "膝盖微柔伸展不受力", dx: -98, dy: -22 }
              ]
            },
            {
              code: "02",
              tag: "02 / 勾脚",
              title: "脚尖最大限度勾向自己",
              desc: "保持膝盖不动，缓慢用力把脚尖大幅向回勾向小腿前侧，让大腿前侧与小腿肚产生轻微拉伸唤醒感。",
              breath: "勾脚时轻呼气",
              bullets: [
                "注意看 3D 动作：只是脚踝在大幅度来回摆动，整条大腿并不需要抬离凳子！",
                "这和正式动作「01 坐姿伸膝直腿抬高」不同，踝泵只热身关节润滑液，不会累。"
              ],
              callouts: [
                { joint: "lFoot", text: "脚尖最大幅度向回勾紧", dx: 98, dy: -20 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "勾紧维持 1–2 秒醒肌",
              desc: "在脚尖勾到最深的位置停顿 1–2 秒，会感觉到膝盖上方肌肉轻轻紧了一下，帮助髌骨进入轨道。",
              breath: "短暂停留自然呼吸",
              bullets: [
                "右膝前侧应当完全 0 痛感、只有暖暖的活动感。",
                "若同时练「双脚交替」，此时另一侧顺势绷直脚背。"
              ],
              callouts: [
                { joint: "rKnee", text: "感受膝盖上方温和收紧", dx: 96, dy: -24 }
              ]
            },
            {
              code: "04",
              tag: "04 / 绷脚",
              title: "缓慢踩油门式向前绷脚",
              desc: "像踩钢琴踏板一样温柔把脚尖向远方延伸绷直，释放脚踝僵硬后，再接着下一轮回勾。",
              breath: "绷脚延伸时吸气",
              bullets: [
                "节奏约 1.5–2 秒来回一次，共做 20 次即可。",
                "热身结束后，再去做「01 坐姿伸膝直腿抬高」会顺滑很多。"
              ],
              callouts: [
                { joint: "rFoot", text: "如踩踏板般向远方伸展", dx: 96, dy: 22 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_bend",
              label: "勾脚时膝盖跟着弯",
              desc: "一勾脚就把膝盖弯曲提起，变成蹬自行车动作，达不到滑液预热效果。",
              fix: "大腿后侧一直放松贴住凳缘或保持稳定伸展，只让脚踝像门轴一样前后摆。"
            },
            {
              id: "slouch",
              label: "弓背低头盯着脚",
              desc: "全程弯腰驼背低头，还没正式练腿先把腰脖子看酸了。",
              fix: "双手轻撑凳边立直胸口，眼睛平视斜前方即可。"
            }
          ],
          gymTip: "做这个动作完全不用去碰瑜伽垫，坐在平凳、固定器械坐垫或高箱上花 1 分钟就能做完；后面接着练「01 坐姿直腿抬高」会特别省力不卡。",
          safetyNote: "全幅度勾绷脚时若右膝有任何卡顿，可轻微缩小脚踝幅度。"
        },
        {
          id: "warmup-hip-circles",
          num: "W2",
          isWarmup: true,
          name: "扶架站姿画圈开髋",
          setsReps: "1 × 10次/侧",
          restSec: 20,
          weight: "自重 · 扶器械柱",
          equipment: "龙门架/外展机旁单手扶柱 · 髋关节灵活度热身",
          apparatus: "cable_mid",
          defaultView: { yaw: 0.42, pitch: 0.22, zoom: 1.02 },
          muscles: ["glutes"],
          muscleNote: "珊瑚色高亮侧臀与髋周肌群；先把髋关节画圆润滑好，等下做坐姿髋外展/内收更不容易腰累。",
          variants: [
            { id: "right", label: "右腿画圈" },
            { id: "left", label: "左腿画圈" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "单手扶稳器械架单脚微悬空",
              desc: "站在髋外展机或龙门架立柱旁，内侧手轻扶架柱找平衡，非活动腿踩实地面（膝盖微柔不锁死），活动腿脚尖离地几厘米。",
              breath: "吸气收腹立直骨盆",
              bullets: [
                "如果用右膝伤侧站立支撑觉得微累，优先换「手扶稳架柱」多借一点手部平衡。",
                "腰背像靠在墙上一样挺直，不要塌腰。"
              ],
              callouts: [
                { joint: "rHand", text: "轻扶器械架稳住重心", dx: -96, dy: -20 },
                { joint: "lKnee", text: "支撑膝保持温和微柔", dx: 92, dy: 16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 前展",
              title: "大腿微屈向斜前方提起",
              desc: "以髋部为圆心，轻柔把大腿向前上方、再向外侧顺时针划开一个温和的小圆弧，膝盖只轻微自然跟随不需深弯。",
              breath: "腿向外划开时呼气",
              bullets: [
                "圆圈画小一点（碗口到盘子大小）就好，不要强求高抬腿！",
                "想象是用膝盖侧面去轻画一个柔和的小椭圆。"
              ],
              callouts: [
                { joint: "rKnee", text: "以髋带腿轻柔划向外侧", dx: 96, dy: -16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 后收",
              title: "外展后划至侧后方收圆",
              desc: "腿划到身体正侧面后顺势温和向后方划回，此时能感觉到侧臀和臀后侧微微发暖唤醒。",
              breath: "划向侧后方维持平稳呼吸",
              bullets: [
                "后划时千万不要借机塌腰挺肚子，幅度比你想的小一半即可。",
                "全程保持骨盆正面朝前不跟着大幅度歪扭。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆正对前方不大幅扭转", dx: -102, dy: -10 }
              ]
            },
            {
              code: "04",
              tag: "04 / 回位",
              title: "柔和落地完成闭环",
              desc: "整条腿顺滑落回中心起始点算 1 次，前旋 5 次、后旋 5 次共 10 次后换另一条腿。",
              breath: "回正下落时吸气",
              bullets: [
                "速度放慢，感觉髋窝里面热起来就达到热身目标。",
                "做完这组站姿开髋就可以坐上去练髋外展啦。"
              ],
              callouts: [
                { joint: "chest", text: "立直躯干全程保持优雅平稳", dx: 96, dy: -32 }
              ]
            }
          ],
          faults: [
            {
              id: "trunk_lean",
              label: "上半身大幅歪倒代偿",
              desc: "为了把腿抬得老高，整个腰向左或向右歪斜过去，其实是在折腰不是在开髋。",
              fix: "把画圈幅度缩小到舒适范围，哪怕只外开 30° 也坚持头顶像有线吊着不动。"
            },
            {
              id: "knee_snap",
              label: "抬得太高猛弯膝甩腿",
              desc: "像踢正步或高抬腿一样把膝盖猛往上顶，反而牵拉到右膝正前方肌腱。",
              fix: "保持小幅度低位置划圈，感受大腿根部在转动而不是膝盖往上窜。"
            }
          ],
          gymTip: "站着就能热身好髋关节，连去拿泡沫轴或找垫子的步骤都省了，直接扶着外展机旁边顺手画 10 个圈就可以开练。",
          safetyNote: "右腿作为支撑脚时若微觉疲劳，可换双脚短暂着地或左手轻扶稳架再继续。"
        }
      ],
      cardio: "0%–1% 坡度平地快走 20 分钟（小步轻落，速度 4.5–5.0 km/h，全程右膝 0 痛感；若走累可改轻阻小屈膝划船机 10 分钟或直接结束）",
      exercises: [
        {
          id: "seated-slr",
          num: "01",
          name: "坐姿伸膝直腿抬高",
          setsReps: "3 × 15/侧",
          restSec: 40,
          weight: "自重 · 平凳坐姿",
          equipment: "平凳坐姿 · 股四头肌内侧稳定（护膝康复）",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.92, pitch: 0.24, zoom: 1.02 },
          muscles: ["quads"],
          muscleNote: "珊瑚色高亮大腿前侧肌肉；膝盖保持 0° 完全伸直不摩擦关节面，是唤醒髌骨保护肌最安全的新手动作。",
          variants: [
            { id: "right", label: "右腿优先" },
            { id: "left", label: "左腿激活" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "坐稳凳沿撑手伸直腿",
              desc: "坐在平凳前缘，上身微微后倾用双手轻扶凳边稳定躯干；非工作脚踩稳地面，工作腿完全伸直脚跟微离地。",
              breath: "自然吸气绷紧大腿前侧",
              bullets: [
                "先把工作腿的脚尖向回勾向自己，把膝盖骨轻轻锁稳。",
                "如果不习惯坐着，也可回家躺在床上练，全程不用躺健身房垫子。"
              ],
              callouts: [
                { joint: "rKnee", text: "膝盖保持完全伸直不弯", dx: 96, dy: -22 },
                { joint: "rFoot", text: "脚尖向回勾紧再抬腿", dx: 98, dy: 20 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "直腿慢抬至齐凳高度",
              desc: "保持膝盖像一根直木棍一样绝不打弯，靠大腿前侧根部缓慢将整条腿抬高至与凳面差不多齐平。",
              breath: "缓慢抬腿时呼气",
              bullets: [
                "整个抬腿动作完全用 2 秒慢起，不靠甩动惯性。",
                "感觉大腿前内侧（膝盖上方一掌）微微收紧发暖。"
              ],
              callouts: [
                { joint: "chest", text: "微后倾撑稳凳沿不塌腰", dx: -102, dy: -32 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "高点稳控 2 秒不颤抖",
              desc: "在膝盖保持笔直、右膝前方完全 0 痛感的舒适高度停顿 2 秒，充分稳定髌骨周围肌群。",
              breath: "顶端停顿平稳呼吸",
              bullets: [
                "如果觉得腿抬太高腰酸，稍微降低到离地一尺高度就非常有效。",
                "全程右膝正前方应该没有任何顶痛或弹响。"
              ],
              callouts: [
                { joint: "rKnee", text: "高点稳控停留 2 秒", dx: 96, dy: -24 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢控下放保留微张力",
              desc: "用 2–3 秒控制着慢慢把直腿落回接近地面（脚跟微悬空不砸地），继续下一组下一次。",
              breath: "控制下放时吸气",
              bullets: [
                "养伤期做完右腿 15 次再换左腿平衡，作为整堂臀腿课的护膝开机动作。",
                "如果感到下腰借力，双手再往后扶稳凳边一点。"
              ],
              callouts: [
                { joint: "waist", text: "核心轻收避免用腰带腿", dx: -104, dy: -16 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_bend",
              label: "膝盖弯曲借力",
              desc: "抬起时膝盖不知不觉弯成钝角，既失去稳定髌骨的作用又容易拉扯肌腱。",
              fix: "先用力把大腿前侧绷紧、脚尖死死勾向自己再离地，抬高幅度小一半也没关系。"
            },
            {
              id: "slouch_back",
              label: "含胸塌腰后倒",
              desc: "整个人弓背往后瘫坐在凳上，借肚子和下腰把腿甩起来。",
              fix: "双手扶稳凳边支撑立直胸口，保持上身与地面呈稳定 65° 左右倾角。"
            }
          ],
          gymTip: "放在周一第一个动作相当于给右膝做「安全热身开机」；如果觉得坐凳面偏低，也可以去坐在高靠背训练凳上把靠背调成 45° 斜躺做，更省腰。",
          safetyNote: "本动作要求右膝痛感必须为 0；若抬起超过 30° 有牵拉不适，降低一半高度即可。"
        },
        {
          id: "seated-hip-abduction",
          num: "02",
          name: "坐姿器械髋外展",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "20–30 kg 插片",
          equipment: "坐姿髋外展/内收机 · 侧臀与上臀（护膝核心）",
          apparatus: "hip_machine",
          defaultView: { yaw: 1.06, pitch: 0.42, zoom: 0.96 },
          muscles: ["glutes"],
          muscleNote: "珊瑚色高亮侧臀与臀中肌区域；把侧臀练强能直接稳住骨盆和膝盖对线，是养伤期最好的「天然护膝」。",
          variants: [
            { id: "upright", label: "直背练侧臀" },
            { id: "lean", label: "微前倾练上臀" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "调窄挡板坐稳",
              desc: "把腿架挡板向外翻紧贴膝盖外侧，拉起调节手柄将腿架收到最窄位坐稳，双脚轻踩踏杆、膝盖保持轻松不顶力。",
              breath: "自然吸气立直脊柱",
              bullets: [
                "新手首选「直背靠椅、脚尖朝正前方」，膝盖几乎不承受体重。",
                "双手轻握座椅两侧把手稳定上身。"
              ],
              callouts: [
                { joint: "lKnee", text: "挡板紧贴大腿外侧", dx: 98, dy: -28 },
                { joint: "lFoot", text: "脚尖朝前踩稳踏杆", dx: 96, dy: 20 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "臀外侧平稳推开",
              desc: "稳定腰腹不晃动，用臀部两侧发力平滑地把双腿向两侧推开，速度约 1–2 秒推到最宽。",
              breath: "向外推开时呼气",
              bullets: [
                "脚尖全程朝前，避免小腿外侧发僵。",
                "感受压力集中在屁股外侧，右膝盖应该是完全放松的。"
              ],
              callouts: [
                { joint: "rKnee", text: "双腿对称平稳向外推", dx: -102, dy: -16 },
                { joint: "chest", text: "上身稳定不跟着甩动", dx: -96, dy: -36 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "最宽处停顿 1 秒",
              desc: "在双腿推到最宽、臀部外侧明显发紧酸胀的位置停顿 1 秒，确保屁股不离开坐垫。",
              breath: "顶峰短促呼气收紧",
              bullets: [
                "下腰贴住靠背（直背版）或核心收紧（微前倾版），不要塌腰。",
                "以后恢复爬坡时全靠今天练出来的侧臀稳住膝盖！"
              ],
              callouts: [
                { joint: "pelvis", text: "坐骨稳贴坐垫不抬臀", dx: 100, dy: -22 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢控合拢不撞片",
              desc: "抵抗器械拉力缓慢将双腿合回起始位，在插片差 1 厘米碰到底前停住，立刻开始下一次外展。",
              breath: "控制合拢时吸气",
              bullets: [
                "回放速度保持 2 秒左右，不要突然松力撞片。",
                "全程右膝保持轻松自然折角。"
              ],
              callouts: [
                { joint: "waist", text: "慢放控制不借腰回弹", dx: -104, dy: -18 }
              ]
            }
          ],
          faults: [
            {
              id: "torso_swing",
              label: "借腰前后晃",
              desc: "重量选偏重时，每次推开都要靠上半身猛地前后起伏甩动借力。",
              fix: "调轻一档到 20 kg 左右，让整个后背像粘在椅背上一样稳定不动。"
            },
            {
              id: "fast_slam",
              label: "猛回弹撞片",
              desc: "推开后直接放松大腿，让配重片「砰」地撞回底座后再靠惯性弹出去。",
              fix: "心里默数「1 秒推开、1 秒停住、2 秒慢合」，合拢差一点撞片前就转回下一次。"
            }
          ],
          gymTip: "坐姿髋外展对前膝非常友好，甚至被称为“女生养膝练臀神器”；初次从 20 kg 试起最舒服。",
          safetyNote: "如果双脚踩在踏杆的位置让右膝弯曲略紧，可以把脚稍往前伸一点放到脚踏更前缘以减少屈膝角。"
        },
        {
          id: "seated-hip-adduction",
          num: "03",
          name: "坐姿器械髋内收",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "15–25 kg 插片",
          equipment: "坐姿髋外展/内收机 · 大腿内侧",
          apparatus: "hip_machine",
          defaultView: { yaw: 1.02, pitch: 0.44, zoom: 0.96 },
          muscles: ["inner_thigh"],
          muscleNote: "珊瑚色高亮大腿内侧内收肌群，做完 02 原地翻转挡板即可开练，零屈膝冲击又能紧致大腿内侧。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "挡板翻内调宽起始",
              desc: "原地不换机器，把两块腿架挡板向内旋转 180° 贴住大腿内侧，拉起调节手柄把双腿展开到舒适的宽距。",
              breath: "自然吸气挺直腰背",
              bullets: [
                "先选自己大腿内侧有轻微舒服拉伸感的展开档位，不强求极限宽。",
                "配重比外展略轻一档（15–25 kg），后背贴稳椅背。"
              ],
              callouts: [
                { joint: "lKnee", text: "挡板翻至大腿内侧贴稳", dx: 100, dy: -24 },
                { joint: "lFoot", text: "双脚轻踩踏杆放松脚踝", dx: 96, dy: 22 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "大腿内侧平稳内夹",
              desc: "保持脊柱直立，用大腿内侧发力平滑地把双腿向中间夹拢，注意力集中在大腿根内侧。",
              breath: "向内夹拢时呼气",
              bullets: [
                "避免含胸低头或用双手使劲往下拽着椅子晃。",
                "感觉像用膝盖内侧去把中间的空气夹紧。"
              ],
              callouts: [
                { joint: "rKnee", text: "大腿内侧发力向中夹拢", dx: -102, dy: -18 },
                { joint: "chest", text: "挺胸贴背不向前驼", dx: -96, dy: -36 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "合拢前停顿挤压",
              desc: "在两块软垫即将靠拢（还差约两指距离）处停顿 1 秒，充分挤压大腿内侧肌群。",
              breath: "合拢瞬间短暂呼气收紧",
              bullets: [
                "如果配重片提前撞到底，说明起始角度拉得不够宽，可调宽一格。",
                "保持双肩放松远离耳朵。"
              ],
              callouts: [
                { joint: "pelvis", text: "保持坐稳不往前滑臀", dx: 98, dy: -20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢控展开拉伸内侧",
              desc: "有控制地让器械把双腿缓慢拉开至起始宽位，感受大腿内侧充分伸展后接着夹拢。",
              breath: "缓慢展开时吸气",
              bullets: [
                "在最宽位置不要靠惯性弹开，以免拉伤腹股沟。",
                "做完最后 1 次先拉起调节手柄把腿架收拢再安全起身。"
              ],
              callouts: [
                { joint: "waist", text: "匀速展开保护髋内侧", dx: -104, dy: -14 }
              ]
            }
          ],
          faults: [
            {
              id: "rounded_back",
              label: "圆背低头",
              desc: "夹紧时整个人往前缩成一团、低头看腿，不仅含胸还容易让骨盆跟着后倾。",
              fix: "后脑勺和肩胛轻贴靠背，视线平视前方，只动两条大腿向中间合拢。"
            },
            {
              id: "fast_slam",
              label: "猛夹猛弹",
              desc: "靠快速开合冲刺，最宽处猛地被拉扯、合拢时又撞到一起。",
              fix: "减轻 5 kg，按照「1 秒夹拢、1 秒停住、2 秒慢放打开」的节奏把线条练深。"
            }
          ],
          gymTip: "这台机器做完外展不用离开座位，原地翻转挡板就能连着做内收，整个过程中小腿几乎不怎么吃力，右膝完全轻松。",
          safetyNote: "上下器械时务必先拉调节杆把两腿架收回中间再迈步起身，避免扭转膝盖。"
        },
        {
          id: "db-rdl",
          num: "04",
          name: "轻哑铃罗马尼亚硬拉",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "每手 3–5 kg（护膝轻负重）",
          equipment: "双只轻哑铃 · 臀大肌与腘绳肌",
          apparatus: "db_pair",
          defaultView: { yaw: 1.32, pitch: 0.24, zoom: 1.05 },
          muscles: ["glutes", "hamstrings"],
          muscleNote: "珊瑚色高亮臀部与大腿后侧腘绳肌；小腿全程几乎垂直地面，几乎零膝盖弯曲压力，养伤期最理想的塑臀动作。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "贴腿持铃直立",
              desc: "双脚与髋同宽站稳，双手握轻哑铃轻贴大腿前侧，膝盖只保留微屈约 10–15° 锁定不动。",
              breath: "自然吸气稳定躯干",
              bullets: [
                "养伤期先用 3–5 kg 轻哑铃甚至空手试做，确认右膝正前方 0 痛感。",
                "重心偏向脚掌中后部，不要压脚尖。"
              ],
              callouts: [
                { joint: "chest", text: "沉肩挺胸收核心", dx: 95, dy: -36 },
                { joint: "lHand", text: "哑铃紧贴大腿前侧", dx: 92, dy: 16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "推臀向后折叠",
              desc: "保持小腿垂直地面几乎不动，只把臀部缓慢向后平移推出去，哑铃顺着大腿滑至膝盖下方半掌。",
              breath: "下放全程均匀吸气",
              bullets: [
                "膝盖不能再往前方顶！小腿一直保持竖直，前膝盖就完全不会受力。",
                "感觉力量全在屁股往后坐和大腿后侧拉长。"
              ],
              callouts: [
                { joint: "pelvis", text: "臀部持续向后平移", dx: -115, dy: -26 },
                { joint: "lAnkle", text: "小腿垂直不前顶膝盖", dx: -95, dy: 22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "后侧拉伸停稳",
              desc: "感到大腿后侧与臀下沿有清晰拉伸感时停住 1 秒，保持背部平直不拱腰。",
              breath: "拉伸底端保持半秒",
              bullets: [
                "只需下放到过膝盖半掌位置即可，不用勉强低头摸脚。",
                "背部始终平直。"
              ],
              callouts: [
                { joint: "waist", text: "腰背始终保持平直", dx: -102, dy: -38 },
                { joint: "rKnee", text: "膝角固定保护前膝", dx: 94, dy: 24 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "臀部向前推回",
              desc: "重心踩脚后跟，用臀部和大腿后侧发力将髋部推回直立位，站直时轻夹臀部。",
              breath: "推回起身时呼气",
              bullets: [
                "站直后肋骨收回骨盆上方，切勿向后顶腰。",
                "若站久觉得右腿稍累，组间直接坐回旁边的训练凳上休息。"
              ],
              callouts: [
                { joint: "pelvis", text: "髋部前推夹臀还原", dx: -110, dy: -18 }
              ]
            }
          ],
          faults: [
            {
              id: "rounded_back",
              label: "低头弓背",
              desc: "为追求哑铃摸到脚面而弯曲腰椎、含胸低头，压力全转移到下腰。",
              fix: "在腰背还绝对平直的深度（过膝盖 5 cm 左右）就停住，感受大腿后侧拉紧即到位。"
            },
            {
              id: "too_much_knee",
              label: "屈膝过多",
              desc: "下放时膝盖大幅向前顶出去变成深蹲，立刻会让右膝前方受力痛起来。",
              fix: "小腿前面仿佛紧贴着一根杠，下放时绝不让膝盖往前顶动一毫米。"
            }
          ],
          gymTip: "如果拿 4–5 kg 哑铃依然觉得右膝前侧有一丝隐隐发紧，立刻先用空手或 2 kg 哑铃做「靠墙顶臀」练习，等完全无感再加重量。",
          safetyNote: "小腿垂直是这个动作护膝的关键；站立途中如右膝有刺痛感立刻停下该动作。"
        }
      ]
    },
    {
      id: "tue",
      label: "周二",
      shortFocus: "美背细臂 · 坐姿零压膝",
      warmup: "站姿空手肩袖外旋 12 次 + 站姿扩胸绕肩画圈 12 次（全程站姿，彻底唤醒肩胛避免练背耸肩）",
      warmups: [
        {
          id: "warmup-shoulder-er",
          num: "W1",
          isWarmup: true,
          name: "站姿空手肩袖外旋",
          setsReps: "2 × 12次",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 肩袖稳定防耸肩（练背前热身）",
          apparatus: "standing",
          defaultView: { yaw: 0.48, pitch: 0.20, zoom: 1.14 },
          muscles: ["rear_delts", "back"],
          muscleNote: "珊瑚色高亮后肩与上背深层稳肩肌群；做完再拉高位下拉，就不会用脖子硬拽。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "大臂贴肋肘弯 90° 掌心相对",
              desc: "双脚微开自然站稳，上臂轻轻夹在身体两侧（像腋下夹着两张纸），屈肘 90° 让双手放在身体前方、大拇指朝外指一点点。",
              breath: "吸气沉肩收肋骨",
              bullets: [
                "如果记不住手型，记住两只大臂全程贴住肋骨不离开身体。",
                "肩膀远离耳朵下沉。"
              ],
              callouts: [
                { joint: "rElbow", text: "大臂像夹着纸一样轻贴体侧", dx: -96, dy: 6 },
                { joint: "lShoulder", text: "双肩放松下沉", dx: 96, dy: -26 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "小臂像开门一样向外打开",
              desc: "保持手肘位置原地不动，像推开两扇半掩的门一样，只让小臂带着手背缓慢向外侧平转打开。",
              breath: "外旋打开时呼气",
              bullets: [
                "不需要拿哑铃，空手做到后肩微酸就是正确发力。",
                "打开时肋骨不要顺便往前挺起。"
              ],
              callouts: [
                { joint: "lHand", text: "以手肘为轴小臂平转外开", dx: 98, dy: 0 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "肩后微夹停顿 1–2 秒",
              desc: "外旋至小臂朝向斜外侧 45°–60° 左右时柔和停住 1–2 秒，感受两边肩胛骨向后下方轻轻靠拢。",
              breath: "顶端停顿平稳呼吸",
              bullets: [
                "不要为了追求展开角度硬把双肘挤出体侧。",
                "感受肩关节后侧热暖起来。"
              ],
              callouts: [
                { joint: "chest", text: "胸口自然微挺但肋骨不飞出", dx: -100, dy: -22 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制旋回身前准备位置",
              desc: "用 2 秒控速将小臂轻柔合回正前方 90° 起始位，手肘仍稳贴躯干，继续下一次。",
              breath: "慢速合回时吸气",
              bullets: [
                "连续做 12 次 × 2 组，不到 2 分钟即可上高分子下拉架。",
                "也可在两组高位下拉间隙顺手做几下放松脖子。"
              ],
              callouts: [
                { joint: "lElbow", text: "回放时手肘依然稳靠体侧", dx: 96, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "elbow_flare",
              label: "手肘离开身体往外飘",
              desc: "一打开手就把整个肘子离开肋骨往斜后甩，结果肩袖没激活，手腕还别扭。",
              fix: "幻想肘尖用胶带贴在腰侧，只让前臂绕着这个轴平转开合。"
            },
            {
              id: "shrug",
              label: "耸肩缩脖子外开",
              desc: "两边肩膀往上吊起借力，本来为了防斜方肌酸，结果热身先耸肩了。",
              fix: "开口打开前先吐一口气让肩膀重重沉下去，留出清晰脖子线条。"
            }
          ],
          gymTip: "不需要弹力带也能做！站在镜子前看自己双手打开角度左右对称即可，穿背心或短袖能明显看到后肩在轻轻收紧。",
          safetyNote: "全徒手无负重，若肩前侧觉得有轻微挤夹感，稍微减小外开幅度即可。"
        },
        {
          id: "warmup-arm-circles",
          num: "W2",
          isWarmup: true,
          name: "站姿扩胸绕肩画圈",
          setsReps: "2 × 12次",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 胸肩打开与肩胛滑行（练背前热身）",
          apparatus: "standing",
          defaultView: { yaw: 0.65, pitch: 0.22, zoom: 1.04 },
          muscles: ["shoulders", "chest"],
          muscleNote: "珊瑚色高亮前胸展开与整圈肩部关节面；把含胸圆肩先解开，等下划船和下拉发力直接翻倍。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "立姿双手轻垂身前",
              desc: "双脚轻松站稳与髋同宽，膝盖微柔不锁死，双手自然垂在大腿前外侧，目视前方放松脖颈。",
              breath: "深吸气拉长头顶与脊柱",
              bullets: [
                "如果久坐办公容易含胸驼背，这个热身能立刻拉开胸口。",
                "全程保持肚脐微微向内收，不借机塌腰。"
              ],
              callouts: [
                { joint: "waist", text: "轻收小腹保持站姿直立", dx: -96, dy: 0 },
                { joint: "lHand", text: "双臂自然伸长准备向前举", dx: 92, dy: 14 }
              ]
            },
            {
              code: "02",
              tag: "02 / 上举",
              title: "双臂经身前顺滑划过头顶",
              desc: "双臂轻快而受控地从身体正前方缓缓抬起划至耳朵斜前方，像伸一个舒服的懒腰但肩胛保持平稳不上吊。",
              breath: "双臂上前抬起时吸气",
              bullets: [
                "手肘不用僵硬绷直，可以带非常柔和的微弯。",
                "如果举过头觉得肩峰发紧，圈画在斜前方宽一点即可。"
              ],
              callouts: [
                { joint: "rShoulder", text: "不耸肩，顺滑带动肩胛上升", dx: -98, dy: -26 }
              ]
            },
            {
              code: "03",
              tag: "03 / 扩胸",
              title: "向两侧后方划开胸口",
              desc: "到达高点后掌心微转向外，双臂像张开大翅膀一样向斜后下方大大展开，拉开日常发紧的胸小肌。",
              breath: "往外后方扩胸画弧时呼气",
              bullets: [
                "这是整圈动作最舒服的一段，清楚感到胸前伸展开、背心夹紧。",
                "依然控制住腰腹，不把肚子往前顶出去充当扩胸。"
              ],
              callouts: [
                { joint: "chest", text: "柔和打开胸前，夹紧上背肩胛", dx: -102, dy: -16 },
                { joint: "lHand", text: "沿宽大圆弧向后下画开", dx: 96, dy: -10 }
              ]
            },
            {
              code: "04",
              tag: "04 / 回落",
              title: "沉肩落回身侧完成一圈",
              desc: "双臂沿着画圆轨迹顺滑回到大腿两侧，把双肩稳稳沉下来，接着下一圈（后半程可反方向画几圈）。",
              breath: "下落回体侧时自然吸气",
              bullets: [
                "向后划大圈 8–10 次后再向前划 4 次，让整个肩窝热起来。",
                "做完你会觉得上背立刻轻亮挺拔很多。"
              ],
              callouts: [
                { joint: "rHand", text: "平稳落回起始准备位", dx: -92, dy: 12 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "绕到高点时耸肩卡脖",
              desc: "手刚一过耳朵就下意识把整个斜方肌拉高去够天花板。",
              fix: "高点手臂略向前斜 V 字形一点，留足肩膀下沉空间。"
            },
            {
              id: "rib_flare",
              label: "挺腰撅屁股充当开胸",
              desc: "手一往后拉就把下腰往前顶弯、肋骨飞出来，肩背反而没动到位。",
              fix: "手往后打开的同时吐一口气收住下肋骨，只动胸腔和手臂。"
            }
          ],
          gymTip: "如果健身房旁正好空着空位，站在那里转 20 秒大圈就够；不需要拿弹力带也能高效拉开上胸。",
          safetyNote: "肩膀有旧伤弹响者，手臂略微向外多开一点呈大 V 字画圈即可避免弹响。"
        }
      ],
      cardio: "轻阻力护膝划船机 15–20 分钟（风阻调低至 2–3 挡、滑座回滑腿只微屈不深折膝，多用拉背发力；若右膝微紧改 0% 平地慢走 15 分钟）",
      exercises: [
        {
          id: "lat-pulldown",
          num: "01",
          name: "坐姿高位下拉",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "15–20 kg 插片",
          equipment: "高位下拉架 · 背阔肌（全程坐姿）",
          apparatus: "cable_lat",
          defaultView: { yaw: 0.68, pitch: 0.24, zoom: 0.96 },
          muscles: ["back"],
          muscleNote: "珊瑚色高亮背部外侧背阔肌；全程坐姿对膝盖零冲击，还能打造显腰细的倒三角美背。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "膝垫卡稳宽握横杆",
              desc: "海绵压垫调至轻卡大腿上方（不要狠狠压在膝盖骨上），双手比肩略宽正握横杆坐稳，微后倾约 10°。",
              breath: "吸气微沉肩胛骨",
              bullets: [
                "海绵垫压在大腿中段即可，避开右膝上方敏感处。",
                "先将双肩轻轻向下沉离开耳朵。"
              ],
              callouts: [
                { joint: "lShoulder", text: "先沉肩再准备拉杆", dx: 102, dy: -36 },
                { joint: "lKnee", text: "压垫贴稳大腿避开膝盖骨", dx: 92, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "手肘垂直向下带动",
              desc: "把注意力放在双肘同时朝腰侧向下压，带出横杆流畅拉向锁骨上方。",
              breath: "下拉发力时呼气",
              bullets: [
                "手掌只当挂钩，用腋下后侧与背部发力压肘。",
                "横杆垂直下落，不要猛地往后仰。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘部朝两侧垂直下压", dx: 106, dy: -12 },
                { joint: "chest", text: "横杆拉向上胸锁骨处", dx: -102, dy: -26 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "锁骨上方挤压停顿",
              desc: "横杆停在锁骨上方约一指处，感受背部外侧与中下斜方肌收紧，停留半秒。",
              breath: "底端短暂呼气夹背",
              bullets: [
                "下拉到下巴至锁骨之间即可。",
                "胸口保持微挺，肩头不前扣。"
              ],
              callouts: [
                { joint: "chest", text: "背阔肌收紧停留半秒", dx: 96, dy: -18 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制回放充分伸展",
              desc: "用背部顶住重量缓慢放回横杆，直到双臂在头顶自然伸直并感到腋下背部微微拉开。",
              breath: "放回横杆时吸气",
              bullets: [
                "回放速度保持 2 秒左右，不要被插片拽回去。",
                "全程耳朵与肩膀保持明显距离。"
              ],
              callouts: [
                { joint: "rShoulder", text: "全程远离耳朵不耸肩", dx: -112, dy: -32 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩代偿",
              desc: "下拉时斜方肌上束紧绷抬起、脖子变短，练完脖子比背还酸。",
              fix: "减一格插片到 15 kg，每次拉之前默念「沉肩、肘找肋骨」，拉到锁骨即停。"
            },
            {
              id: "lean_back",
              label: "过度后仰",
              desc: "身体大幅向后躺成 45° 借体重惯性拉下横杆。",
              fix: "保持上身只微后倾 10–15° 不再继续摆动。"
            }
          ],
          gymTip: "如果小臂容易先酸，可以换成窄一点的对握把先找背阔肌发力感。",
          safetyNote: "只做颈前下拉至锁骨处，切勿颈后下拉；大腿压垫避开膝盖骨。"
        },
        {
          id: "seated-cable-row",
          num: "02",
          name: "坐姿绳索划船",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "15–20 kg 插片",
          equipment: "低位绳索划船 · 中背菱形肌",
          apparatus: "cable_row",
          defaultView: { yaw: 1.05, pitch: 0.24, zoom: 0.96 },
          muscles: ["back"],
          muscleNote: "珊瑚色高亮肩胛间中背部，拉回圆肩改善体态，全程膝盖保持舒适微屈几乎不动。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "蹬稳踏板立直腰背",
              desc: "双脚稳踩踏板、右膝保持微屈舒服角度（不必死顶直也不要折太深），坐骨坐正立直腰背。",
              breath: "自然吸气立直脊柱",
              bullets: [
                "启动时可以稍微前移一点坐姿让右膝更舒展，不要被踏板顶疼。",
                "保持腹部轻收，不要塌腰或驼背。"
              ],
              callouts: [
                { joint: "waist", text: "坐直脊柱收紧核心", dx: -102, dy: -32 },
                { joint: "lHand", text: "微屈膝掌心相对握把", dx: 98, dy: -10 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "先夹肩胛再拉向肚脐",
              desc: "先将两侧肩胛骨往后靠拢下沉，顺势把双肘沿腰侧向后拉向腹部脐上。",
              breath: "后拉时呼气",
              bullets: [
                "肘部紧贴身体两侧往后走，不要向外高高架起。",
                "拉向肚脐附近而非胸口上方，减少耸肩。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘贴身侧拉向腰后", dx: -106, dy: -20 },
                { joint: "chest", text: "肩胛向中间夹紧", dx: 96, dy: -36 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "挺胸夹背定格 1 秒",
              desc: "把手接近腹部时停住 1 秒，想象背部正中夹着一支笔，胸口自然展开。",
              breath: "峰值短暂呼气定格",
              bullets: [
                "肩膀继续下压，不要随手腕回勾而前耸。",
                "下巴保持中立不前伸。"
              ],
              callouts: [
                { joint: "chest", text: "背部夹紧停留 1 秒", dx: 98, dy: -22 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制前送打开肩胛",
              desc: "保持躯干竖直不前扑，缓慢伸肘并让肩胛骨自然向前打开还原。",
              breath: "向前还原时吸气",
              bullets: [
                "整个过程膝盖角度维持固定不动，不靠蹬腿借力。",
                "若踩踏板时右膝感到前顶，稍微往后挪坐垫调舒展角度。"
              ],
              callouts: [
                { joint: "waist", text: "还原时保持躯干直立", dx: -102, dy: -16 }
              ]
            }
          ],
          faults: [
            {
              id: "rounded_back",
              label: "圆背含胸",
              desc: "往前送回把手时整个后背弯成弓形，拉起时又耸肩。",
              fix: "腰椎始终立得像一根笔直的筷子，只让肩胛骨前后滑动。"
            },
            {
              id: "swing_back",
              label: "后仰晃动",
              desc: "靠上半身大幅摇摆甩动重量，下背和膝盖一起使劲蹬。",
              fix: "调轻插片到 12.5–15 kg，锁住双腿只动背部与双臂。"
            }
          ],
          gymTip: "养伤期间踩踏板选 15 kg 这种不用狠蹬踏板就能稳住的轻量最合适，保护右膝零压力。",
          safetyNote: "启动时切忌猛蹬踏板靠腿顶直推回身体，双腿保持微屈放松。"
        },
        {
          id: "one-arm-db-row",
          num: "03",
          name: "单臂哑铃支撑划船",
          setsReps: "3 × 12/侧",
          restSec: 45,
          weight: "单只 4–6 kg",
          equipment: "平凳手扶 + 单只哑铃 · 背部外侧（不跪凳）",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.92, pitch: 0.3, zoom: 1.04 },
          muscles: ["back"],
          muscleNote: "珊瑚色高亮单侧背阔肌；采用双脚稳站地上、单手扶凳版，不把膝盖跪在训练凳上，护膝又卫生。",
          variants: [
            { id: "left", label: "左手划" },
            { id: "right", label: "右手划" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双脚踩地扶凳平直背",
              desc: "双脚舒适踩地微屈膝站稳（不用跪上平凳），一手扶稳凳沿，另一手垂直握哑铃自然下垂。",
              breath: "自然吸气稳住双肩",
              bullets: [
                "不跪凳就能避免压迫右膝凸起处，也更干净。",
                "双肩与骨盆都保持正对地面。"
              ],
              callouts: [
                { joint: "rHand", text: "支撑手垂直推稳凳面", dx: -102, dy: 12 },
                { joint: "chest", text: "双肩保持同一水平面", dx: 96, dy: -34 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "沿弧线拉向腰胯旁",
              desc: "以肘部向斜后上方拉起哑铃，就像把哑铃放进口袋旁边，而不是直直拔向胸口。",
              breath: "拉起哑铃时呼气",
              bullets: [
                "上臂紧贴体侧走，不要翻开这侧肩膀。",
                "腿部保持放松微屈站稳不动。"
              ],
              callouts: [
                { joint: "lElbow", text: "手肘贴体侧向腰后拉", dx: 100, dy: -26 },
                { joint: "lHand", text: "哑铃拉向腰胯侧边", dx: 92, dy: 16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "肘过背线短暂定格",
              desc: "当肘尖略高于背部平面、哑铃靠近腰侧时停顿 1 秒，感受单侧腋下后侧发紧。",
              breath: "顶点短促停顿",
              bullets: [
                "视线看向凳面前方地板，后颈与脊椎顺直。",
                "支撑侧腹部微收阻止身体扭动。"
              ],
              callouts: [
                { joint: "lShoulder", text: "勿借转体往上硬扛", dx: 98, dy: -38 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "有控制放回伸展位",
              desc: "沿原斜线慢慢放低哑铃至手臂自然垂直，允许肩胛在最低点轻微前移拉伸背阔肌。",
              breath: "缓慢下放时吸气",
              bullets: [
                "最低点仍保持躯干水平张力。",
                "完成一侧 12 次后先坐回凳上休息 10 秒再换手。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆始终朝向地面", dx: -108, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "torso_twist",
              label: "躯干旋转",
              desc: "拉起哑铃时整侧肩膀和胸口跟着朝天花板掀开，用扭腰代偿背部力量。",
              fix: "假设背上端着一杯水不能洒，把支撑脚踩稳一点，拉到腰侧就停。"
            },
            {
              id: "shrug",
              label: "耸肩提拉",
              desc: "只把哑铃直直往胸口上提，肘部外翻、斜方肌高度紧张。",
              fix: "让哑铃沿着斜线划向「裤兜」而不是「腋窝」。"
            }
          ],
          gymTip: "如果可调平凳调高一格（30° 上斜）手扶更省腰也更不累膝盖，非常适合养伤期。",
          safetyNote: "切勿采用一腿跪在平凳上的传统做法，双脚踩地微屈站姿既护膝又卫生。"
        },
        {
          id: "cable-face-pull",
          num: "04",
          name: "绳索面拉",
          setsReps: "3 × 15",
          restSec: 45,
          weight: "7.5–12.5 kg",
          equipment: "眉齐绳索 + 双头绳 · 三角肌后束",
          apparatus: "cable_mid",
          defaultView: { yaw: 0.72, pitch: 0.2, zoom: 0.98 },
          muscles: ["rear_delts", "back"],
          muscleNote: "珊瑚色高亮三角肌后束与上背，改善圆肩驼背的王牌动作；双脚近乎直立站稳即可，无膝盖压力。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "正握双头绳拉直绳索",
              desc: "将龙门架滑轮调至眉眼高度，拇指朝向自己握住绳索两端，后退两步微弓步站稳（右腿放后面伸直更省力）。",
              breath: "自然吸气沉肩",
              bullets: [
                "左腿稍在前微屈、右腿在后伸直踩实，让右膝全程处于伸展放松位。",
                "双臂向前伸直时插片已悬空。"
              ],
              callouts: [
                { joint: "lHand", text: "拇指朝后握稳双头绳", dx: 96, dy: -22 },
                { joint: "lFoot", text: "微前后站稳放松右膝", dx: 92, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "向额头两侧拉并外旋",
              desc: "将绳索朝眉心与额头方向平拉过来，同时把绳尾向两侧分开、手背顺势向后微旋。",
              breath: "向后拉动时呼气",
              bullets: [
                "手肘保持与肩齐高或略低于肩，不要高过耳朵。",
                "上半身纹丝不动。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂抬平与肩齐高", dx: 102, dy: -16 },
                { joint: "head", text: "绳结拉向额头眉心前", dx: -102, dy: -36 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "耳侧外旋夹紧 1 秒",
              desc: "双手位于耳朵两侧、大臂外旋到最舒适处停顿 1 秒，感受肩后侧与肩胛骨中间酸紧。",
              breath: "顶峰呼气收紧肩后束",
              bullets: [
                "头保持在原地不动，不要伸脖子去迎绳索。",
                "肋骨保持下压。"
              ],
              callouts: [
                { joint: "rShoulder", text: "肩胛后缩不耸肩", dx: -106, dy: -18 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "缓慢送回保持恒定张力",
              desc: "沿水平轨迹缓慢伸直双臂还原，确保插片不撞底，感受肩后侧缓慢拉长。",
              breath: "前送还原时吸气",
              bullets: [
                "这动作重在精准激活，不需要拼大重量。",
                "全程保持肩膀离开耳朵。"
              ],
              callouts: [
                { joint: "waist", text: "躯干竖直不前后摆", dx: -102, dy: 12 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩含胸",
              desc: "双肩顺势抬起靠近耳朵，上斜方肌发酸。",
              fix: "把重量调轻一档，先将胸口微微挺开再平拉向眉心。"
            },
            {
              id: "lean_back",
              label: "后仰借力",
              desc: "插片选太重，每次都要靠上身往后倒才能拽过来。",
              fix: "减轻 2.5–5 kg，核心收紧让上半身纹丝不动。"
            }
          ],
          gymTip: "女生在龙门架上常用 7.5–10 kg；如果觉得站着脚累，甚至可以把训练凳拉到滑轮前坐着拉。",
          safetyNote: "前脚稍在前、患侧右腿放在后方保持伸直脚踩实，能大幅减少站姿对右前膝的压力。"
        },
        {
          id: "seated-db-curl",
          num: "05",
          name: "坐姿哑铃交替弯举",
          setsReps: "3 × 12/侧",
          restSec: 45,
          weight: "每手 2–4 kg",
          equipment: "高靠背凳 + 双只轻哑铃 · 肱二头肌（坐姿护膝）",
          apparatus: "bench_upright",
          defaultView: { yaw: 0.65, pitch: 0.22, zoom: 1.04 },
          muscles: ["biceps"],
          muscleNote: "珊瑚色高亮上臂前侧肱二头肌；专门改成高靠背坐姿，既能彻底省去站立膝盖负担，还能防借力甩腰。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "靠稳直背垂臂贴侧",
              desc: "把训练凳靠背调高立稳，双脚舒适平踩地上让右膝放松；背部贴紧靠背，双手持轻哑铃垂于身体两侧。",
              breath: "自然吸气贴稳靠背",
              bullets: [
                "大臂贴在体侧并靠稳后背，想借腰晃都晃不了。",
                "手腕保持平直不要向内折腕。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂固定在身侧不前晃", dx: 100, dy: -16 },
                { joint: "rHand", text: "手腕保持中立不折腕", dx: -98, dy: 14 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "小臂向上弯举旋腕",
              desc: "保持上臂位置不动，以肘为轴将前臂向上举起，上升过程顺势把掌心旋向肩前。",
              breath: "弯举上抬时呼气",
              bullets: [
                "手肘留在身侧中线附近，不要往前滑。",
                "双脚只是轻踩地面，膝盖完全放松不使劲。"
              ],
              callouts: [
                { joint: "lHand", text: "小臂上举掌心旋朝肩", dx: 96, dy: -32 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "肩前下方收紧 1 秒",
              desc: "弯举至前臂与上臂夹紧且二头肌明显发力处停顿挤压 1 秒。",
              breath: "顶点短暂呼气收紧",
              bullets: [
                "不必把哑铃砸到肩膀上，避免顶端卸力。",
                "双肩保持下沉水平。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩膀不前扣不耸起", dx: 102, dy: -28 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢放 2 秒充分下放",
              desc: "沿着原路有控制地把哑铃慢慢放回体侧，直到手臂几乎伸直但保持微屈张力。",
              breath: "控制下放时吸气",
              bullets: [
                "不要让哑铃靠重力直接甩下来。",
                "下放时注意别磕到训练凳边缘。"
              ],
              callouts: [
                { joint: "waist", text: "后背贴紧靠背零借力", dx: -106, dy: 10 }
              ]
            }
          ],
          faults: [
            {
              id: "lean_back",
              label: "离开靠背借力",
              desc: "举起瞬间上身离开椅背往前一倾再猛往后撞着甩铃。",
              fix: "把重量换到 2–3 kg，整个背贴稳在椅背上不离开一厘米。"
            },
            {
              id: "elbow_forward",
              label: "手肘前移",
              desc: "弯举时手肘大幅向前方抬起，变成前肩在发力。",
              fix: "肘尖始终指向地板，只动小臂向上弯起。"
            }
          ],
          gymTip: "高靠背坐姿练弯举其实比站姿塑形效果更集中，还能顺便坐着歇歇右膝。",
          safetyNote: "腕关节若在旋腕时容易酸痛，直接改用掌心全程相对的「锤式握法」即可。"
        }
      ]
    },
    {
      id: "wed",
      label: "周三",
      shortFocus: "零瑜伽垫核心 · 100% 站姿燃脂",
      warmup: "站姿抱臂胸椎旋转每侧 10 次 + 站姿叉腰收肋核心呼吸 8 次（100% 站姿激活深层核心，零垫子）",
      warmups: [
        {
          id: "warmup-thoracic-twist",
          num: "W1",
          isWarmup: true,
          name: "站姿抱臂胸椎旋转",
          setsReps: "2 × 10次/侧",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 上背灵活与腰腹预热（核心日热身）",
          apparatus: "standing",
          defaultView: { yaw: 0.42, pitch: 0.24, zoom: 1.08 },
          muscles: ["core", "back"],
          muscleNote: "珊瑚色高亮腹斜肌与上背胸椎带；先把上胸椎转灵活，等下推帕洛夫和砍木头完全不拧腰不扭膝！",
          variants: [
            { id: "left", label: "向左转体" },
            { id: "right", label: "向右转体" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "骨盆正前双手抱臂贴胸",
              desc: "双脚比肩略宽稳稳踩实，膝盖微柔不僵直，双手轻柔交叉放在两侧肩前，把骨盆和膝盖像水泥固定一样正对正前方。",
              breath: "吸气拉长脊柱顶头",
              bullets: [
                "记住核心原则：肚脐以下（骨盆和右膝）像冻住一样不许乱拧。",
                "只准备转动肚脐以上的胸口区域。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆与膝盖朝前固定不动", dx: -102, dy: 8 },
                { joint: "chest", text: "双手环抱胸前准备旋胸", dx: 96, dy: -22 }
              ]
            },
            {
              code: "02",
              tag: "02 / 转体",
              title: "上胸带动手臂柔和向左/右转",
              desc: "腰腹轻微收紧护住腰椎，缓缓把胸骨、双肩与抱住的手臂一起平转开约 35°–45°。",
              breath: "呼气缓缓平转胸腔",
              bullets: [
                "视线自然跟着胸口方向一起平滑转动即可，不要猛甩头。",
                "双脚脚底全程贴实地面不踮起。"
              ],
              callouts: [
                { joint: "lShoulder", text: "以胸椎带动双肩同步旋开", dx: 98, dy: -24 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "末端柔和抗阻停顿 1 秒",
              desc: "感觉肚脐下方依然对着正前方、胸口和上侧腹已经绷到温和极限时停顿 1 秒，能感到侧腰微微热起。",
              breath: "末段停顿轻微吐气收紧",
              bullets: [
                "哪怕只转开 30° 也是黄金质量，千万不要靠扭臀凑角度。",
                "右膝全程完全没有旋转拧压力。"
              ],
              callouts: [
                { joint: "waist", text: "体会侧腹收紧与腰椎安全保护", dx: -100, dy: -10 }
              ]
            },
            {
              code: "04",
              tag: "04 / 回正",
              title: "平稳旋回中立正前位置",
              desc: "可控吸气并将胸口旋回正前方中立位，左转 10 次后切换「向右转体」10 次，或交替进行。",
              breath: "旋回正面时吸气",
              bullets: [
                "如果切换上方「向左/向右转体」按钮，可直接对称练习。",
                "热身完成直接去旁边的龙门架做「帕洛夫抗旋转推举」衔接最棒。"
              ],
              callouts: [
                { joint: "chest", text: "回正到与骨盆一条直线", dx: 96, dy: -24 }
              ]
            }
          ],
          faults: [
            {
              id: "hip_turn",
              label: "骨盆和膝盖跟着一起大扭",
              desc: "以为自己转身转了 70°，其实是把胯和膝盖全扭过去了，既白练又磨右膝。",
              fix: "把两脚大脚趾踩稳不动，想象裤腰带前方照着一束手电筒光永远直指正前方。"
            },
            {
              id: "lean_back",
              label: "边转边往后仰倒塌腰",
              desc: "核心没有先微收，一转体就把胸仰往天花板、腰往前顶。",
              fix: "保持耳垂、肩膀、胯在一条竖直线上垂直平转，就像原地拧水龙头。"
            }
          ],
          gymTip: "这步就是周三全部站姿抗旋转/砍木头动作的「无负重预习版」，做完 1 分钟马上就能找到只转胸不扭膝的感觉。",
          safetyNote: "因为足底稳踏不动且不拧膝，右膝处于零扭矩状态，非常安全。"
        },
        {
          id: "warmup-rib-breath",
          num: "W2",
          isWarmup: true,
          name: "站姿叉腰收肋核心呼吸",
          setsReps: "2 × 8次深呼吸",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 深层腹横肌激活（替代仰卧死虫呼吸）",
          apparatus: "standing",
          defaultView: { yaw: 0.52, pitch: 0.20, zoom: 1.12 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮深层腹横肌；不用躺地板也能先「套上一圈隐形束腰」，练完核心腰围更紧致。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双手轻握腰腹两侧站立",
              desc: "站直双脚与骨盆同宽，双手像掐腰一样轻轻扶在肋骨下缘与侧腰之间，方便用手亲身感受腹壁扩张与收紧。",
              breath: "放松肩膀先吐出余气",
              bullets: [
                "完全不用躺到健身房垫子上做呼吸，靠在角落站着 1 分钟就能做完。",
                "检查骨盆不要过度前倾撅屁股。"
              ],
              callouts: [
                { joint: "lHand", text: "双手轻扶下肋两侧感受呼吸", dx: 96, dy: 8 },
                { joint: "rShoulder", text: "双肩始终放松远离耳朵", dx: -96, dy: -26 }
              ]
            },
            {
              code: "02",
              tag: "02 / 吸气",
              title: "360° 向双手侧面吸满气",
              desc: "用鼻子深而慢地吸气约 3 秒，注意不要向上耸起肩膀或挺胸，而是把气吸进下肋骨和侧腰把双手往外轻轻顶开一点点。",
              breath: "鼻吸气 3 秒撑开侧腰",
              bullets: [
                "吸气时应该感到手掌两侧微微被顶开，而不是锁骨往耳朵冲。",
                "膝盖自然轻柔不锁死。"
              ],
              callouts: [
                { joint: "waist", text: "侧腰与下肋向四周温柔扩张", dx: -102, dy: -4 }
              ]
            },
            {
              code: "03",
              tag: "03 / 吐气收肋",
              title: "像吹蜡烛般把肋骨往下收窄",
              desc: "嘴巴微微撅起慢慢均匀吐气约 4–5 秒，同时感觉到下肋骨向下、向中间靠拢，小腹像穿上窄牛仔裤拉拉链一样平坦收紧。",
              breath: "口慢吐气 4–5 秒收紧腹横肌",
              bullets: [
                "双手能明显摸到侧腰和肚子变紧硬了一圈，就是深层核心开机信号！",
                "这比单纯拼命瘪肚子有效十倍。"
              ],
              callouts: [
                { joint: "chest", text: "下肋温和向内向下收合", dx: 98, dy: -22 },
                { joint: "pelvis", text: "骨盆保持中立不前倾", dx: -96, dy: 14 }
              ]
            },
            {
              code: "04",
              tag: "04 / 保持",
              title: "保持核心微张力进入下一口",
              desc: "在呼气末稍作停顿 1 秒感受「隐形束腰」扣好后，再柔和松开些许进入下一口 360° 吸气，完成 8 次深呼吸。",
              breath: "呼气末停顿 1 秒感受贴合",
              bullets: [
                "每次正式练站姿高位卷腹或手提箱持铃时，保持刚刚 30% 的收肋张力。",
                "完全不会粗腰，专门收窄腰围。"
              ],
              callouts: [
                { joint: "waist", text: "记住呼气末这种收紧腰围感", dx: 98, dy: 4 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug_inhale",
              label: "吸气时猛耸肩抬锁骨",
              desc: "吸气全吸到胸口上面去了，脖子肩胛瞬间绷紧，小腹一点没激活。",
              fix: "对着镜子吸气，看着两边肩膀必须像石头一样纹丝不动。"
            },
            {
              id: "arch_back",
              label: "站着塌腰撅屁股呼吸",
              desc: "肋骨一直往前方顶起、后腰凹出大弯，呼再久的气下腹也收不住。",
              fix: "吐气时稍微尾骨向下微卷 1 厘米，把肋骨底边正正对准裤腰带。"
            }
          ],
          gymTip: "这其实是物理治疗和核心训练中最经典的「站姿 360° 呼吸」，既不需要躺瑜伽垫，又能在 1 分钟内把小肚子内收力量调到最高。",
          safetyNote: "呼吸节奏自然舒缓，切忌憋气过久头晕。"
        }
      ],
      cardio: "0% 坡度平地快走 25 分钟（速度 4.6–5.2 km/h，严禁爬坡与爬楼机；也可拆为 15 分钟平地走 + 10 分钟轻阻小屈膝划船机）",
      exercises: [
        {
          id: "cable-pallof-press",
          num: "01",
          name: "龙门架站姿帕洛夫推举",
          setsReps: "3 × 12/侧",
          restSec: 45,
          weight: "5–10 kg",
          equipment: "胸齐绳索 + D 型把 · 深层核心（代替仰卧死虫式）",
          apparatus: "cable_mid",
          defaultView: { yaw: 0.56, pitch: 0.24, zoom: 0.96 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮深层腹横肌与侧腹；它是公认的「站姿版死虫式」，不用躺公用瑜伽垫也能收紧小肚子与骨盆。",
          variants: [
            { id: "left", label: "左侧受拉" },
            { id: "right", label: "右侧受拉" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "侧身站立双手贴胸握把",
              desc: "把滑轮调至胸口高度，侧身站在龙门架旁走出一步拉紧绳索；双脚舒适踩稳（膝盖保持轻松微柔），双手紧握把贴在胸骨正前。",
              breath: "吸气立直脊柱收肋骨",
              bullets: [
                "绳索会试图把你往机器方向横向拉扭，先用肚子稳住站正。",
                "全程直立不弯膝深蹲，右膝毫无压力。"
              ],
              callouts: [
                { joint: "lHand", text: "双手叠加握把贴胸正中", dx: 96, dy: -22 },
                { joint: "waist", text: "收紧腹部对抗横向拉力", dx: -104, dy: -16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "水平向正前方推直双臂",
              desc: "保持双肩与胸口正朝正前方纹丝不动，匀速将手柄从胸前水平向前推直。",
              breath: "向前推直时慢吐气",
              bullets: [
                "吐气同时把肚脐向脊柱方向吸进去，抗旋转感觉会瞬间拉满。",
                "双臂沿着身体正中线直线推出去，不要被绳子拉歪。"
              ],
              callouts: [
                { joint: "lHand", text: "沿正中线水平推直", dx: 98, dy: 12 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "直臂稳停抗旋 2 秒",
              desc: "双臂完全前伸锁稳停顿 2 秒，感受整个腹壁和侧腰像束腰带一样发紧发热。",
              breath: "吐尽尾气锁紧 2 秒",
              bullets: [
                "检查一下手柄有没有歪向滑轮一侧——应该正好指着正前方。",
                "肩膀沉下来远离耳朵。"
              ],
              callouts: [
                { joint: "chest", text: "胸口始终正对正前方", dx: -102, dy: -32 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制收回胸前再换边",
              desc: "缓慢弯肘将手柄水平收回到胸骨正前方（插片不撞底），做完 12 次转身 180° 换另一侧受拉。",
              breath: "收回胸前时吸气",
              bullets: [
                "收回时肚子依然保持微收，别松掉腹压。",
                "轻重量 5–7.5 kg 慢慢推就极有感觉。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆稳正不跟着扭转", dx: 96, dy: 20 }
              ]
            }
          ],
          faults: [
            {
              id: "torso_twist",
              label: "躯干被拉偏旋转",
              desc: "推出去时双臂和胸口顺着绳索方向偏转过去，没有真正对抗旋转。",
              fix: "调轻到 5 kg，在正前方找一根柱子或镜框作参照，手指一直正对着它。"
            },
            {
              id: "shrug",
              label: "耸肩手臂硬推",
              desc: "肩膀紧绷耸起，用胳膊硬撑而不收紧肚子。",
              fix: "沉下双肩、先把气吐出一半收紧腹部，再用平和的节奏推出双臂。"
            }
          ],
          gymTip: "如果只有一个双头绳，直接把双头绳套在龙门架上、双手合握绳结中央做帕洛夫推举也完全一样。",
          safetyNote: "站姿时两脚略宽于髋踩稳、保持微柔不深弯膝，右膝处于完全休息放松状态。"
        },
        {
          id: "standing-cable-crunch",
          num: "02",
          name: "龙门架站姿高位卷腹",
          setsReps: "3 × 15",
          restSec: 45,
          weight: "10–15 kg",
          equipment: "高位绳索 + 双头绳 · 腹直肌（代替跪姿卷腹）",
          apparatus: "cable_high",
          defaultView: { yaw: 1.05, pitch: 0.24, zoom: 0.96 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮腹部前侧腹直肌；全程直立不用跪在地面上，既避免磕伤右膝凸起，又不躺公用垫子。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "背对滑轮立定固定绳结",
              desc: "滑轮升到最高挂上双头绳，背对龙门架走出一小步直立站稳；双手抓绳头贴在太阳穴或双肩上方固定不动。",
              breath: "吸气立直微挺胸",
              bullets: [
                "臀部收紧像木桩一样定住，膝盖保持轻松微柔不再弯曲。",
                "双手臂锁死贴在头部两侧，全程不再单独拉动。"
              ],
              callouts: [
                { joint: "lHand", text: "双手贴太阳穴旁锁死", dx: 98, dy: -32 },
                { joint: "pelvis", text: "双腿与臀部站稳锁定", dx: -102, dy: 16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "弯胸椎将肋骨卷向肚脐",
              desc: "保持屁股和双腿稳住不动，想象把上胸和肋骨像折纸一样向下卷向肚脐，把后背弯成 C 字。",
              breath: "向下卷腹时大口呼气",
              bullets: [
                "重心始终落在全脚掌，不要为了往下弯而把屁股往后撅。",
                "边弯边把肺里的气吐干净，马甲线收得最深。"
              ],
              callouts: [
                { joint: "chest", text: "胸肋向肚脐方向卷屈", dx: 102, dy: -18 },
                { joint: "waist", text: "只弯上腹腰椎成 C 字", dx: -100, dy: -22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "底端挤压停留 1 秒",
              desc: "当上腹卷到最紧、手肘大致朝向骨盆前上方时停顿 1 秒，用力夹紧腹直肌。",
              breath: "底端吐尽气息夹紧",
              bullets: [
                "幅度不需要弯到腰酸，站姿下弯约 30–40° 腹肌已经极酸。",
                "视线看向前下方肚子位置，脖子不使劲。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘向腹部前侧靠拢", dx: 96, dy: 20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "逐节展开控制回直",
              desc: "用腹肌顶住绳索拉力缓慢展开胸椎回到直立起始位（插片不撞底），立刻衔接下一次。",
              breath: "回直展开时吸气",
              bullets: [
                "回直时收住肋骨，不要被绳子猛地拽着往后仰腰。",
                "双脚全程平踩地板纹丝不动。"
              ],
              callouts: [
                { joint: "pelvis", text: "还原时臀部不后撅", dx: -106, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "hip_hinge",
              label: "直背鞠躬代偿",
              desc: "后背始终笔直、只靠折叠髋部把屁股往后撅，变成鞠躬而不是卷腹。",
              fix: "背靠或想象身后半步有墙不能碰，屁股轻夹住，只让胸口向肚脐靠近。"
            },
            {
              id: "arm_pull",
              label: "手臂往下硬拽",
              desc: "双手离开太阳穴往下拼命拽绳索，变成了手臂在做功。",
              fix: "调轻到 10 kg，手指轻扣贴紧鬓角不动，纯粹靠收腹带动身体微卷。"
            }
          ],
          gymTip: "如果感觉站姿拉高滑轮重心偏后，稍微向前迈半步、两脚前后微微错开一点踩稳会稳得多。",
          safetyNote: "完全避免了跪姿对右膝凸起处的直接压迫；如果下腰微微发紧，说明选重太重或卷幅过大，立刻减一格插片。"
        },
        {
          id: "cable-woodchop",
          num: "03",
          name: "龙门架站姿斜向伐木",
          setsReps: "3 × 12/侧",
          restSec: 45,
          weight: "7.5–12.5 kg",
          equipment: "高位侧向绳索 · 侧腹斜肌与低冲击燃脂",
          apparatus: "cable_high",
          defaultView: { yaw: 0.56, pitch: 0.24, zoom: 0.96 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮腰腹两侧与核心，斜向拉动既雕出干净侧腰线条，又能在零跳跃前提下稳步拉高心率燃脂。",
          variants: [
            { id: "left", label: "右上拉向左下" },
            { id: "right", label: "左上拉向右下" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "侧身站立双手斜举握绳",
              desc: "将龙门架滑轮调至肩上方高度，侧身站立于架旁并双脚略宽踩稳；双手拉稳绳索延伸向斜上方滑轮侧。",
              breath: "自然吸气立直核心",
              bullets: [
                "双臂保持接近伸直（留微屈不锁死），离滑轮近的手在下方、远手在上握稳。",
                "膝盖保留极轻微的缓冲，不深弯也不猛扭。"
              ],
              callouts: [
                { joint: "lHand", text: "双臂长臂向斜上方握绳", dx: 96, dy: -26 },
                { joint: "lKnee", text: "双脚踩稳膝盖勿乱扭", dx: 92, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "腰腹带动斜拉至对侧胯",
              desc: "保持手臂长臂形态不变，依靠胸椎旋转与腹部收紧发力，斜向下把绳索拉向远离机器一侧的髋外侧。",
              breath: "斜向下拉时呼气",
              bullets: [
                "想象是用肚子和侧腰带动手臂走斜线，而不是弯着肘硬拉。",
                "内侧脚尖可随身体自然微转一点点保护膝盖。"
              ],
              callouts: [
                { joint: "waist", text: "用腰腹带动胸椎旋转", dx: -102, dy: -16 },
                { joint: "rHand", text: "斜线拉向对侧腰胯旁", dx: -98, dy: 18 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "斜下端收腹定格 1 秒",
              desc: "绳索拉至对侧髋部外侧停顿 1 秒，能明显感受到斜拉一侧腰腹紧致酸胀。",
              breath: "底端短暂呼气锁住",
              bullets: [
                "此时身体依然保持直立，不要弯腰驼背去够地板。",
                "双肩下沉不耸脖。"
              ],
              callouts: [
                { joint: "chest", text: "核心稳住不过度前扑", dx: 96, dy: -30 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "沿原斜线慢送回高点",
              desc: "控制绳索沿原斜线缓慢回送到斜上方起始位（插片不碰撞），完成 12 次后换另一侧。",
              breath: "回送还原时吸气",
              bullets: [
                "回去的过程保持腹部绷紧，别被重量拽得失去平衡。",
                "节奏流畅自然。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆稳固下肢不晃", dx: -100, dy: 22 }
              ]
            }
          ],
          faults: [
            {
              id: "arm_bend",
              label: "弯肘用手硬扯",
              desc: "上身几乎没旋转，两个胳膊肘弯着拼命往下拽，练完手臂比肚子累。",
              fix: "调轻到 7.5 kg，手臂始终像两根长桨一样接近伸直，纯用转胸口带动。"
            },
            {
              id: "knee_twist",
              label: "膝盖跟着内扣扭转",
              desc: "为了拉得更远把两只脚死死粘在地上却硬拧膝盖，容易给右膝带去旋转剪切力。",
              fix: "控制胸椎温和转动 35° 左右即止，或者允许靠近滑轮那只脚顺势轻踮脚跟跟着转。"
            }
          ],
          gymTip: "这是代替「垫上登山跑」的最佳站姿替代项，零跳跃、零腕痛、也彻底不沾地面。",
          safetyNote: "务必注意保持脚尖与膝盖始终指向同一方向，绝对不要锁死脚底硬拧膝关节。"
        },
        {
          id: "standing-knee-march",
          num: "04",
          name: "站姿控腹慢提膝",
          setsReps: "3 × 16/侧",
          restSec: 40,
          weight: "自重 · 站姿（护膝温和版）",
          equipment: "徒手站姿（可扶立柱）· 下腹与骨盆控制（代替地面平板）",
          apparatus: "none",
          defaultView: { yaw: 0.65, pitch: 0.22, zoom: 1.04 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮前侧腹部与深层稳定肌群；站姿温和抬膝替代地面平板撑，完全不躺地不跪地，抬腿高度可随右膝舒服程度自由调整。",
          variants: [
            { id: "left", label: "左腿提膝" },
            { id: "right", label: "右腿提膝" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "直立收腹移重心",
              desc: "双脚与髋同宽站直，双手轻叉腰或轻扶身旁架柱；收紧肋骨与小腹，将重心平稳移到支撑脚上。",
              breath: "自然吸气立直脊柱",
              bullets: [
                "支撑腿保持自然直立或极轻微缓冲。",
                "骨盆左右摆平，头顶向上延伸。"
              ],
              callouts: [
                { joint: "chest", text: "挺胸收肋不后仰", dx: -98, dy: -32 },
                { joint: "pelvis", text: "骨盆左右保持水平", dx: 96, dy: -16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "下腹发力慢速抬腿",
              desc: "用下腹部轻轻将一侧大腿向上提起（抬到舒服的微屈角度即可，不强求折太深），速度慢而稳。",
              breath: "向上抬腿时呼气收腹",
              bullets: [
                "重点是「慢抬 + 收紧下腹」，而不是甩脚跟蹭屁股。",
                "右膝不需要折太死，大腿抬起大约 45–60° 就已经很有效果。"
              ],
              callouts: [
                { joint: "lKnee", text: "温和抬膝右膝保持轻松", dx: 96, dy: 14 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "高点稳平衡停 1 秒",
              desc: "在可控且右膝完全无不适的高度稳住身体平衡停留 1 秒，感受下腹绷紧。",
              breath: "高点短暂呼气稳控",
              bullets: [
                "避免身体顺势往后倒来借力抬高。",
                "新手单手轻扶深蹲架柱子做更稳更集中。"
              ],
              callouts: [
                { joint: "waist", text: "下腹发力稳住平衡", dx: -102, dy: -14 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "轻点地面平滑换边",
              desc: "缓慢有控制地把抬起的脚轻放回地面，踩稳后再控制下一次或交替另一侧。",
              breath: "落脚时吸气",
              bullets: [
                "落地脚掌轻放，不要重重跺脚震到膝盖。",
                "每边慢做 16 次即感到下腹发暖。"
              ],
              callouts: [
                { joint: "lFoot", text: "脚掌轻柔落回地面", dx: 96, dy: 24 }
              ]
            }
          ],
          faults: [
            {
              id: "lean_back",
              label: "提膝时上身后仰",
              desc: "每次抬腿上身都往后倒一大截，重心跑偏且腰部代偿。",
              fix: "宁可把抬膝高度降一半，也要保证肩膀始终叠在骨盆正上方。"
            },
            {
              id: "fast_swing",
              label: "借惯性猛甩腿",
              desc: "像踢正步一样甩起来立刻砸下去，几乎没有用到核心控制。",
              fix: "心里默数「2 秒抬起、1 秒停住、2 秒轻放」，慢下来核心立刻酸。"
            }
          ],
          gymTip: "如果站累了想换换花样，也可在休息椅/平凳边缘坐着双手扶凳做温和的「坐姿交替屈髋抬膝」，照样不躺地面。",
          safetyNote: "右腿作为支撑腿或抬起腿时均保持 0 痛感为前提；只要支撑站立觉得右膝稍累，随时单手扶架子或改坐凳完成。"
        }
      ]
    },
    {
      id: "thu",
      label: "周四",
      shortFocus: "上肢线条 · 全坐姿直角肩",
      warmup: "站姿空手肩袖外旋 12 次 + 站姿空手 Y-T 举激活 10 次（先开肩胛再推举，告别斜方肌酸胀）",
      warmups: [
        {
          id: "warmup-shoulder-er-thu",
          num: "W1",
          isWarmup: true,
          name: "站姿空手肩袖外旋",
          setsReps: "2 × 12次",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 上肢推举日关节预热（训前热身）",
          apparatus: "standing",
          defaultView: { yaw: 0.48, pitch: 0.20, zoom: 1.14 },
          muscles: ["rear_delts", "shoulders"],
          muscleNote: "珊瑚色高亮后肩与肩袖稳肩肌群；推上斜哑铃前先稳定肩球窝，不弹响不累脖子。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双肘贴体侧屈臂 90°",
              desc: "自然站姿收腹沉肩，双肘贴住肋侧并保持小臂向前平端，大拇指轻指斜上方。",
              breath: "吸气沉下双肩",
              bullets: [
                "今天要推举和练侧平举，先花 1 分钟润好肩关节尤为重要。",
                "全程双手空手即可。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂始终轻靠体侧", dx: 96, dy: 6 },
                { joint: "rShoulder", text: "远离耳朵充分沉肩", dx: -96, dy: -26 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "小臂向外平转展开",
              desc: "肘点保持在体侧不动，双手对称向外侧转动打开，就像优雅地摊开双掌。",
              breath: "打开外旋时呼气",
              bullets: [
                "动作轻柔匀速，感受后肩一点点发起微热。",
                "注意下肋收稳不往上挺胸借角度。"
              ],
              callouts: [
                { joint: "rHand", text: "小臂顺滑向外平转", dx: -96, dy: 0 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "外旋高点稳夹 1–2 秒",
              desc: "到舒适外展末梢轻轻停顿 1–2 秒，体会两边肩胛骨向背后中间微微收紧滑顺。",
              breath: "高点自然保持呼吸",
              bullets: [
                "肩胛顺滑收紧的感觉待会也能直接带进「坐姿推举」里。",
                "颈部和下腰都维持轻松状态。"
              ],
              callouts: [
                { joint: "chest", text: "胸腔舒展不上挺肋骨", dx: 96, dy: -20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控速回位准备下一轮",
              desc: "慢速合回双手至身体正前方 90° 位，做完 2 组 12 次后马上接做下一项 Y-T 举激活。",
              breath: "回正时吸气",
              bullets: [
                "右膝没有任何下蹲或弯曲压力。",
                "觉得哪边肩略僵可多转 2–3 下。"
              ],
              callouts: [
                { joint: "lHand", text: "轻控回到身体正前 90°", dx: 96, dy: 12 }
              ]
            }
          ],
          faults: [
            {
              id: "elbow_flare",
              label: "肘部飘离身体代偿",
              desc: "手肘没有靠着肋骨，打开时手臂跟着往后甩开。",
              fix: "像腋下各自夹着一根温度计，夹住大臂只转小臂。"
            },
            {
              id: "shrug",
              label: "斜方肌耸肩参与",
              desc: "肩膀忍不住往上提拉，感觉脖子侧面越来越紧。",
              fix: "吐气先把肩头压低 2 厘米再慢慢往外转。"
            }
          ],
          gymTip: "每次练肩练胸前固定花 60 秒做肩袖外旋，推哑铃时肩前侧干净利落完全不痛。",
          safetyNote: "全徒手站姿，注意双手对称轻柔旋开，切勿猛甩到底。"
        },
        {
          id: "warmup-yt-raise",
          num: "W2",
          isWarmup: true,
          name: "站姿空手 Y-T 举激活",
          setsReps: "2 × 10次",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 中下斜方与三角肌激活（练肩前热身）",
          apparatus: "standing",
          defaultView: { yaw: 0.62, pitch: 0.22, zoom: 1.04 },
          muscles: ["shoulders", "rear_delts"],
          muscleNote: "珊瑚色高亮直角肩轮廓与肩后背肌群；不用趴在瑜伽垫上做俯卧 YT，微微站姿前倾 15° 照样精准激活！",
          variants: [
            { id: "y_raise", label: "Y 字斜上举" },
            { id: "t_raise", label: "T 字侧平展" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "站立微俯身 15° 垂臂拇指朝上",
              desc: "双脚舒适踩稳，屁股微微向后折髋一点让上身略微前倾约 15°（保持背平直），双臂自然向下垂起，拇指朝向斜上方像竖起两个大拇指。",
              breath: "吸气拉直背部沉肩",
              bullets: [
                "通常健身房要求趴在垫子上做 YT，我们改为站姿微前倾 15°，干净又零膝压！",
                "可切换上方「Y 字斜上举 / T 字侧平展」分别观察。"
              ],
              callouts: [
                { joint: "waist", text: "微前倾约 15°，腰背保持平直", dx: -98, dy: -4 },
                { joint: "lHand", text: "大拇指朝上斜，不捏拳", dx: 96, dy: 14 }
              ]
            },
            {
              code: "02",
              tag: "02 / 举臂",
              title: "沿 Y 字或 T 字轨迹轻举抬起",
              desc: "从肩膀下方控制双臂沿斜前上方 45°（Y 字）或正侧方（T 字）举起到大约与肩膀同高，全程想着把手往斜前方伸远而不是往上耸。",
              breath: "举起手臂时呼气",
              bullets: [
                "徒手不需要太快，花 2 秒举起到位就很有感觉。",
                "感觉脖子下方的斜方肌完全没有绷住。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩头下沉，手臂向远处斜展", dx: 98, dy: -26 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "高点停顿 2 秒唤醒肩背线条",
              desc: "在 Y 字或 T 字高点轻柔停住 2 秒，会感觉到中背两侧和三角肌中后侧清晰发暖激活。",
              breath: "顶端停顿平稳呼吸",
              bullets: [
                "如果「Y 字举」时觉得肩容易耸起，先专注练「T 字侧平展」一样非常有效。",
                "下背部始终安静，不借机塌腰甩起手臂。"
              ],
              callouts: [
                { joint: "chest", text: "肩胛顺滑包裹上背发力", dx: -102, dy: -20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "缓慢下放回垂臂起始位",
              desc: "用 2 秒控速把双臂轻柔落回体侧前方准备点，连续完成 10 次后稍作休息或切换变式，然后就坐下来开启周四全坐姿直角肩训练！",
              breath: "回放时吸气",
              bullets: [
                "做完热身后，等下推举哑铃和飞鸟的肩感会立刻精准许多。",
                "全程 0 垫子、0 跪姿。"
              ],
              callouts: [
                { joint: "rHand", text: "控制落回，保持下沉姿势", dx: -92, dy: 16 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩用斜方肌甩起手臂",
              desc: "手刚一往上抬就把肩膀一并耸高到耳朵旁，锁骨变得厚重紧绷。",
              fix: "每次上抬前想好先把两根中指和拳头往墙壁远处「伸长」，而不是往天花板提。"
            },
            {
              id: "back_arch",
              label: "大幅塌腰把胸往外仰",
              desc: "抬手臂到达顶端时下意识把后腰弯成桥来凑高度。",
              fix: "下肋轻轻扣住肚子，只举到手臂自然舒展的舒适高度就停住。"
            }
          ],
          gymTip: "站着做 Y-T 举就是很多女生练直角肩前最爱的「隐形神器」，1 分钟热身直接把圆肩斜方代偿压下去。",
          safetyNote: "双膝仅站立支撑无屈伸，右膝全程轻松舒适。"
        }
      ],
      cardio: "轻阻力护膝划船机 15–20 分钟（小屈膝幅度、重背拉顺便收背，或 0% 坡度平地快走 20 分钟，右膝全程 0 痛感）",
      exercises: [
        {
          id: "incline-db-press",
          num: "01",
          name: "上斜哑铃推举",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "每手 3–5 kg",
          equipment: "30° 上斜凳 + 双哑铃 · 上胸与肩前束",
          apparatus: "bench_incline",
          defaultView: { yaw: 0.85, pitch: 0.28, zoom: 1.02 },
          muscles: ["chest", "shoulders", "triceps"],
          muscleNote: "珊瑚色高亮上胸、肩前束与上臂后侧；全程稳坐在 30° 上斜凳上，膝盖完全放松不发力。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "30° 凳面沉肩踩稳",
              desc: "把可调训练凳靠背调到约 30°，双脚轻稳踩地（可稍往前伸让右膝舒展），双手持哑铃推至锁骨正上方。",
              breath: "吸气沉肩锁紧肩胛",
              bullets: [
                "不要把凳背调得太陡，30° 既托起上胸又舒适。",
                "上背与臀部紧贴凳垫。"
              ],
              callouts: [
                { joint: "chest", text: "肩胛骨轻收贴稳靠背", dx: -100, dy: -30 },
                { joint: "lHand", text: "哑铃位于上胸锁骨正上方", dx: 98, dy: -36 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "肘内收 45° 缓慢下放",
              desc: "双肘略微向体侧斜下收拢约 45°，有控制地将哑铃放向锁骨与上胸两侧外缘。",
              breath: "下放哑铃时均匀吸气",
              bullets: [
                "前臂保持与地面大致垂直。",
                "手肘不要水平张开成 T 字保护肩关节。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂与躯干呈约 45°", dx: 102, dy: 12 },
                { joint: "rHand", text: "前臂垂直地面不斜撇", dx: -98, dy: -20 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "上胸外侧停顿半秒",
              desc: "下放到哑铃靠近上胸两侧、腋下前侧有舒服拉伸感时停住半秒。",
              breath: "底端短暂停顿控制",
              bullets: [
                "肩前侧拉得不舒服就少降一点深度。",
                "手腕保持中立立直。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩头下沉远离耳朵", dx: 104, dy: -26 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "向内微弧推回顶峰",
              desc: "用上胸和手臂协同将哑铃沿轻微内聚弧线推回锁骨正上方，顶端留一丝微屈不猛撞。",
              breath: "向上推起时呼气",
              bullets: [
                "顶端两只哑铃留一拳间距。",
                "下腰维持自然小弧度不夸张顶腰。"
              ],
              callouts: [
                { joint: "waist", text: "肋骨下压勿过度挺腰", dx: -102, dy: 18 }
              ]
            }
          ],
          faults: [
            {
              id: "elbow_flare",
              label: "肘部外展过多",
              desc: "大臂向两侧平平拉开成 90° T 字形，容易挤压肩峰。",
              fix: "把哑铃斜摆成轻微「八」字形，下放时肘尖自然朝斜下方。"
            },
            {
              id: "arch_back",
              label: "过度顶腰",
              desc: "推起时腰椎使劲向上弓离凳面。",
              fix: "双脚舒展踩稳、肚脐轻压向靠背。"
            }
          ],
          gymTip: "坐上斜凳前先伸手拍一下确认卡销卡紧；放回地面时先收铃贴胸、再稳稳坐起。",
          safetyNote: "全程坐姿对膝盖友好；女生 3–5 kg 非常合适，切忌躺着直接往侧面扔铃。"
        },
        {
          id: "seated-db-press",
          num: "02",
          name: "坐姿哑铃肩推",
          setsReps: "4 × 10",
          restSec: 60,
          weight: "每手 3–4 kg",
          equipment: "高靠背训练凳 + 双哑铃 · 三角肌",
          apparatus: "bench_upright",
          defaultView: { yaw: 0.65, pitch: 0.24, zoom: 1.0 },
          muscles: ["shoulders", "triceps"],
          muscleNote: "珊瑚色高亮肩部三角肌与上臂后侧；坐姿靠背完成，零站立负荷同时雕刻清爽直角肩。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "靠稳直背托铃于耳侧",
              desc: "凳背立至 75–85°，双脚舒适踩地让右膝放松，双手持哑铃停在双肩外侧略靠前。",
              breath: "吸气收住肋骨",
              bullets: [
                "大臂稍微向前收约 20–30°（肩胛平面），肩关节更舒服。",
                "手腕叠在肘正上方。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘部略向前收约 20°", dx: 102, dy: 8 },
                { joint: "lHand", text: "手腕叠在肘正上方", dx: 96, dy: -30 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "沿额前上方平稳推起",
              desc: "收紧腹部稳住腰背贴靠背，顺着轨道将哑铃向上推向头顶正上方偏前一点。",
              breath: "向上推举时呼气",
              bullets: [
                "下巴微收，头部不要左右晃。",
                "感觉三角肌前中束发力撑起哑铃。"
              ],
              callouts: [
                { joint: "lShoulder", text: "沉肩发力不向上耸", dx: 104, dy: -20 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "头顶微屈停顿控制",
              desc: "哑铃推至头顶上方两侧、距离大约一拳半时短暂停稳，手肘留一丝微屈。",
              breath: "顶端停顿半秒",
              bullets: [
                "哑铃在耳朵延长线正上方，不跑去脑后。",
                "推起时若斜方肌顶起就略微放低终点。"
              ],
              callouts: [
                { joint: "rHand", text: "双铃在头顶上方保持距离", dx: -102, dy: -34 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制落回耳下肩侧",
              desc: "有控制地将哑铃落回双耳与肩膀之间的水平线附近，前臂保持垂直向下。",
              breath: "缓慢下放时吸气",
              bullets: [
                "不用降得太低以致肘尖甩向身体后方。",
                "保持肋骨贴在骨盆上方。"
              ],
              callouts: [
                { joint: "waist", text: "腰背贴靠背勿前顶", dx: -102, dy: 16 }
              ]
            }
          ],
          faults: [
            {
              id: "arch_back",
              label: "腰椎前挺",
              desc: "没力时整个下腰离开靠背向前挺起借力。",
              fix: "肚脐贴回靠背，哪怕减轻到每手 2 kg 也要直背推起。"
            },
            {
              id: "shrug",
              label: "耸肩缩颈",
              desc: "刚离肩头两侧斜方肌立刻抬高包住脖子。",
              fix: "起推前先刻意沉肩 1 秒。"
            }
          ],
          gymTip: "如果 3 kg 太轻而 4 kg 只能推 6 次，前 2 组用 4 kg、后 2 组换 3 kg 就能完美衔接。",
          safetyNote: "高靠背调成 80° 左右比 90° 完全垂直更友好；双腿自然踩地休息即可。"
        },
        {
          id: "seated-lateral-raise",
          num: "03",
          name: "坐姿哑铃侧平举",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "每手 1.5–3 kg",
          equipment: "平凳坐姿 + 双只小哑铃 · 三角肌中束（护膝防借力）",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.48, pitch: 0.24, zoom: 1.02 },
          muscles: ["shoulders"],
          muscleNote: "珊瑚色高亮肩部外侧三角肌中束；改成坐姿后不仅完全省去站立膝盖负担，还能彻底杜绝下半身甩动借力。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "坐稳凳边双铃置于腿侧",
              desc: "坐在平凳前侧，双脚踩稳舒适位置让右膝放松，上身微微前倾约 5°，双手握轻哑铃自然放在大腿两侧旁。",
              breath: "吸气沉肩收住核心",
              bullets: [
                "女生从 1.5 kg 或 2 kg 起步完全够用，轻重量练出好看直角肩。",
                "手肘保持约 15–20° 自然微弯并锁定。"
              ],
              callouts: [
                { joint: "lElbow", text: "手肘微屈约 15° 锁定", dx: 100, dy: 12 },
                { joint: "lShoulder", text: "肩头先往下沉远离耳朵", dx: 98, dy: -36 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "朝斜前方 30° 平展",
              desc: "保持坐姿上身安静，将大臂沿身体两侧偏前约 30° 向外平举至略低于肩高。",
              breath: "向两侧平举时呼气",
              bullets: [
                "手腕顺着前臂放平即可，不刻意翘小拇指。",
                "感觉是用手臂往房间两侧「伸远」。"
              ],
              callouts: [
                { joint: "lHand", text: "向斜前方 30° 延展抬起", dx: 96, dy: -22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "齐肩略低处停顿控制",
              desc: "抬至手肘大致与肩同高或略低 2–3 cm 处停顿 1 秒，感受肩头外侧饱满微酸。",
              breath: "顶点短促停顿不耸肩",
              bullets: [
                "手肘高度与手腕大致齐平或微高。",
                "不超过肩膀高度，避免斜方肌上束接管。"
              ],
              callouts: [
                { joint: "rShoulder", text: "保持颈肩线条修长", dx: -102, dy: -32 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢放 2 秒保留微张力",
              desc: "用肩外侧控制着缓慢把哑铃放回大腿外侧旁，不碰腿也不靠凳边借力反弹。",
              breath: "缓慢下放时吸气",
              bullets: [
                "慢放 2 秒会让肩部轮廓紧致得非常快。",
                "坐姿下全程躯干保持稳定。"
              ],
              callouts: [
                { joint: "waist", text: "坐姿锁住下肢零甩动", dx: -102, dy: 18 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩代偿",
              desc: "抬手时脖子两侧明显鼓起，斜方肌越练越紧。",
              fix: "把 3 kg 换回 1.5–2 kg，每次抬起想着把哑铃往房间两侧递出去。"
            },
            {
              id: "body_swing",
              label: "借腰晃动甩臂",
              desc: "上身前后大幅摇摆靠惯性把哑铃甩起来。",
              fix: "收紧腹部坐直，做不到就改用更轻哑铃。"
            }
          ],
          gymTip: "如果 2 kg 连做 15 次后面 3 个实在抬不上去，可以在平凳旁先做 10 次标准全幅、最后 5 次稍微减小幅度。",
          safetyNote: "坐姿练侧平举既护右膝又能防借力；自然平举略朝斜前方 30° 最保护肩袖。"
        },
        {
          id: "cable-tricep-pushdown",
          num: "04",
          name: "龙门架绳索下压",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "7.5–12.5 kg",
          equipment: "高位绳索 + 双头绳 · 肱三头肌（扫除拜拜肉）",
          apparatus: "cable_high",
          defaultView: { yaw: 1.05, pitch: 0.24, zoom: 0.96 },
          muscles: ["triceps"],
          muscleNote: "珊瑚色高亮上臂后侧肱三头肌，专项收紧上臂后侧「拜拜肉」；直立微前倾即可，双膝几乎不承重。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "夹肘贴肋握双头绳",
              desc: "面向高位龙门架站稳（左脚稍前踩实、右脚稍后伸直放松右膝），双手掌心相对握双头绳尾端，大臂紧贴体侧。",
              breath: "吸气沉肩锁紧大臂",
              bullets: [
                "大臂夹紧躯干两侧后不再移动。",
                "开始时前臂略高于水平位，插片已悬空。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂全程夹紧躯干不晃", dx: 100, dy: -22 },
                { joint: "lHand", text: "掌心相对自然握稳绳头", dx: 96, dy: 16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "单纯伸肘向下压直",
              desc: "固定肘部位置不动，单靠前臂向下发力伸直，接近最低点顺势把绳尾微微往两侧掰开。",
              breath: "向下压直时呼气",
              bullets: [
                "只动肘关节以下的小臂，肩膀不往前压。",
                "手腕保持中立顺直。"
              ],
              callouts: [
                { joint: "lHand", text: "底部微向两侧分绳夹紧", dx: 98, dy: 24 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "完全伸直定格 1 秒",
              desc: "手臂向两侧下方充分伸直后停顿 1 秒，能清楚感受到大臂后侧紧绷发酸。",
              breath: "底端挤压停留 1 秒",
              bullets: [
                "保持挺胸微沉肩，不要含胸驼背压上去。",
                "视线看向前方或绳索下方。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩头稳定不前扣代偿", dx: -104, dy: -28 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制屈肘回到 90°+",
              desc: "让绳索带着前臂缓慢弯肘上升至胸前高度（略高于 90°），大臂仍留在原位不抬起。",
              breath: "回升还原时吸气",
              bullets: [
                "插片不要回撞到底座。",
                "回升时手肘不要飞到前面去。"
              ],
              callouts: [
                { joint: "waist", text: "身体微前倾保持不动", dx: -102, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "elbow_drift",
              label: "大臂前晃",
              desc: "还原时手肘大幅向前抬，动作掺杂了背部借力。",
              fix: "腋窝底下仿佛夹着两条毛巾，整组做完都不掉。"
            },
            {
              id: "hunch_chest",
              label: "含胸下压",
              desc: "靠整个人往前含胸弯腰用体重压下去。",
              fix: "调轻 2.5 kg，先立直胸口再纯粹伸肘下压。"
            }
          ],
          gymTip: "前后分腿站、把右腿放在后方保持接近伸直踩稳，站着拉下压时右膝盖完全不会累。",
          safetyNote: "手肘有不适时可稍微减小末端外分绳子的幅度或调轻插片。"
        }
      ]
    },
    {
      id: "fri",
      label: "周五",
      shortFocus: "护膝臀部巩固 B · 零深蹲燃脂",
      warmup: "坐姿踝泵勾绷脚 20 次 + 徒手扶髋早安式折髋 12 次（先激活臀部铰链，再做器械外展与后踢）",
      warmups: [
        {
          id: "warmup-ankle-pump-fri",
          num: "W1",
          isWarmup: true,
          name: "坐姿踝泵勾绷脚",
          setsReps: "1 × 20次（交替）",
          restSec: 20,
          weight: "自重 · 平凳坐姿",
          equipment: "平凳坐姿 · 激活下肢循环不磨膝（周五热身）",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.98, pitch: 0.26, zoom: 1.06 },
          muscles: ["quads"],
          muscleNote: "珊瑚色高亮大腿前侧唤醒区；周一练过的温和踝泵热身，周五再拿来用 1 分钟把右膝滑动热开。",
          variants: [
            { id: "alternate", label: "双脚交替泵动" },
            { id: "both", label: "双脚同步勾绷" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "坐稳平凳舒展双腿",
              desc: "坐在平凳前缘扶稳凳边，两腿轻松往前自然伸展，让膝盖骨处于完全放松无压的水平位置。",
              breath: "平稳吸气",
              bullets: [
                "历经一周训练，周五再用最温和的踝泵给双膝做一次温柔扫描确认 0 痛感。",
                "不用躺地上也不用泡沫轴滚地板。"
              ],
              callouts: [
                { joint: "rFoot", text: "双脚在前轻点或微悬准备", dx: 96, dy: 16 },
                { joint: "lKnee", text: "膝盖舒适放松不卡顿", dx: -96, dy: -20 }
              ]
            },
            {
              code: "02",
              tag: "02 / 勾脚",
              title: "脚尖向回勾紧拉伸脚踝",
              desc: "只活动脚踝关节把脚尖大步勾回小腿方向，让大腿前侧轻轻呼应收紧，膝盖位置不动。",
              breath: "勾脚时轻呼气",
              bullets: [
                "如果感到脚踝僵硬，放慢 1 秒体会脚跟往远送的感觉。",
                "双腿可交替勾绷像慢踩水。"
              ],
              callouts: [
                { joint: "lFoot", text: "脚尖向回大步勾向自己", dx: 98, dy: -20 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "顶端勾紧停顿 1–2 秒",
              desc: "在最高勾起角度停留 1–2 秒醒肌，确认右膝前侧只有温和唤醒感而绝无刺痛。",
              breath: "短暂停留呼吸",
              bullets: [
                "如果有任意紧胀感，今天力量动作里的臀后踢与硬拉重量可适当略轻一点。",
                "非常安全的新手自查节拍。"
              ],
              callouts: [
                { joint: "rKnee", text: "确认右膝正前方轻松 0 痛感", dx: 96, dy: -24 }
              ]
            },
            {
              code: "04",
              tag: "04 / 绷脚",
              title: "轻快向前绷脚完成一次",
              desc: "像踮起芭蕾脚背一样向远方温柔绷伸脚尖，再接回勾继续泵动一共 20 次即可进入下一个热身。",
              breath: "绷脚延伸时吸气",
              bullets: [
                "耗时约 50 秒，立刻感到腿脚轻盈起来。",
                "接下来配合徒手折髋做好臀肌发力链接。"
              ],
              callouts: [
                { joint: "rFoot", text: "向远伸展放松小腿后侧", dx: 96, dy: 22 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_bend",
              label: "把膝盖提弯起来踢腿",
              desc: "勾脚的时候膝盖顺便跟着往胸前屈起来。",
              fix: "双膝保持舒适伸直贴平或微柔固定，只让脚踝前后活动。"
            },
            {
              id: "slouch",
              label: "弯腰低头瘫坐凳上",
              desc: "低着头玩手机或把腰弓成 C 字坐着摇脚。",
              fix: "抬头挺胸看前方，顺手把核心姿态调端正。"
            }
          ],
          gymTip: "如果习惯带一个小筋膜球去健身房，坐在凳子上做完踝泵后还可以坐着拿球用手在大腿前外侧肌肉滚动 1 分钟（避开膝盖骨）。",
          safetyNote: "纯踝关节温和活动，全程对髌骨零压力。"
        },
        {
          id: "warmup-hip-hinge",
          num: "W2",
          isWarmup: true,
          name: "徒手扶髋早安式折髋",
          setsReps: "2 × 12次",
          restSec: 20,
          weight: "徒手站姿",
          equipment: "徒手站姿 · 臀肌发力开关预习（周五硬拉/摆荡热身）",
          apparatus: "standing",
          defaultView: { yaw: 1.02, pitch: 0.22, zoom: 1.04 },
          muscles: ["glutes", "hamstrings"],
          muscleNote: "珊瑚色高亮臀部与大腿后侧链；用空手把「屁股往后推、小腿竖直不动膝盖」学会，做哑铃硬拉与摆荡就彻底不会痛膝！",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双手插手掌卡进腹股沟",
              desc: "双脚与肩同宽踩稳地面，膝盖只保持非常轻微的 5°–10° 微屈，两手四指并拢横向轻轻按在大腿根部和肚脐折痕处。",
              breath: "吸气沉肩收紧后背",
              bullets: [
                "用手去感知大腿根（髋折痕）像门合页一样折叠下去的感觉。",
                "整个小腿摆正竖直，仿佛前方贴着墙壁不能往前顶。"
              ],
              callouts: [
                { joint: "lHand", text: "双手卡在髋部折痕引导折叠", dx: 96, dy: -8 },
                { joint: "lKnee", text: "小腿竖直，膝盖不往前顶动", dx: 96, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 后推",
              title: "保持背平只把屁股往后墙推",
              desc: "双手像把骨盆温柔推向身后一样，把臀部水平向后送出去，上身顺势保持像木板一样平直自然前倾约 40°–50°。",
              breath: "吸气缓慢向后顶髋俯身",
              bullets: [
                "不要蹲下去！下放的深度取决于大腿后侧有多紧，不看手掉多低。",
                "头顶到尾椎骨一直是一条平直棍子。"
              ],
              callouts: [
                { joint: "pelvis", text: "屁股直直向后方墙面移动", dx: -98, dy: 0 }
              ]
            },
            {
              code: "03",
              tag: "03 / 拉伸位",
              title: "大腿后侧紧绷停顿 1 秒",
              desc: "感到大腿后侧和屁股下沿被温和拉长绷紧、而且右膝完全没有任何受力感时，舒适停住 1 秒即可。",
              breath: "底部短暂定住准备发力",
              bullets: [
                "通常前倾到上身大约 45° 就很有拉伸感，柔韧性更好也不必折太低。",
                "双手此时被深深夹在腹部与大腿之间。"
              ],
              callouts: [
                { joint: "waist", text: "后背始终平整完全不拱起", dx: -96, dy: -26 }
              ]
            },
            {
              code: "04",
              tag: "04 / 夹臀起",
              title: "脚掌踩地夹臀推回站直",
              desc: "全脚掌踩稳发力，用臀部和大腿后侧把骨盆向前送回站直姿态，顶端屁股轻夹即可，绝不要顶腰后倒。",
              breath: "起身夹臀推髋时呼气",
              bullets: [
                "连续做 12 次找到「纯靠臀后侧发力、膝盖全程休息」的开关。",
                "接下来练哑铃摆荡和外展都会超级有臀感！"
              ],
              callouts: [
                { joint: "chest", text: "立直站定，臀收紧但不挺肚子", dx: 96, dy: -24 }
              ]
            }
          ],
          faults: [
            {
              id: "round_back",
              label: "低头圆背弯腰凑低",
              desc: "屁股没有往后送多少，却自己把后背弯成弓形硬低下去。",
              fix: "眼睛斜看前方 1.5 米地板保持颈背一条线，只要大腿后侧拉紧立刻夹臀起身。"
            },
            {
              id: "knee_bend",
              label: "把折髋做成了半深蹲",
              desc: "下放时忍不住弯大膝盖、膝盖往前顶出去，重新给右膝压重。",
              fix: "把脚后跟与足弓踩重一点，只许屁股往后走、膝盖角度几乎锁定不动。"
            }
          ],
          gymTip: "很多新手练硬拉和摆荡觉得膝盖或腰先酸，就是少了这 1 分钟徒手折髋开关；练顺后再去拿哑铃，发力立刻完全只走臀后侧。",
          safetyNote: "极高护膝安全动作，小腿全程竖直、右膝 0 剪切压力。"
        }
      ],
      cardio: "0% 坡度平地快慢交替走 20 分钟（快走 4.8–5.2 km/h 2 分钟 + 慢走 4.0 km/h 1 分钟循环；严禁 >2% 坡度、爬楼机与跑跳）",
      exercises: [
        {
          id: "seated-hip-abduction-fri",
          num: "01",
          name: "坐姿器械髋外展（上臀侧重）",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "20–30 kg 插片",
          equipment: "坐姿髋外展/内收机 · 上臀饱满与外侧护膝",
          apparatus: "hip_machine",
          defaultView: { yaw: 1.06, pitch: 0.42, zoom: 0.96 },
          muscles: ["glutes"],
          muscleNote: "珊瑚色高亮臀部上外侧；周五默认先用「微前倾练上臀」提升臀线位置（如喜欢坐直也可一键切回「直背练侧臀」）。",
          variants: [
            { id: "lean", label: "微前倾练上臀" },
            { id: "upright", label: "直背练侧臀" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "外翻挡板前倾握扶手",
              desc: "挡板贴大腿外侧、腿架调最窄坐稳后，若用「微前倾」版则保持平直背部略前倾约 20°、双手轻扶前方横杆。",
              breath: "自然吸气收紧核心",
              bullets: [
                "如果机器前方没有抓杆，也可以双手轻搭大腿上侧或扶住门框柱。",
                "全程屁股稳贴坐垫，双脚踩实踏杆让右膝轻松。"
              ],
              callouts: [
                { joint: "chest", text: "微前倾约 20° 主攻上臀", dx: -102, dy: -32 },
                { joint: "lKnee", text: "挡板紧贴大腿外侧", dx: 98, dy: -22 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "上外侧发力平稳推开",
              desc: "保持腰背平直不弓腰，用臀部上外侧力量把双腿对称平稳推开至最宽。",
              breath: "向外推开时呼气",
              bullets: [
                "脚尖朝前不外翻，感觉发力点比直背坐姿略靠臀上方。",
                "右膝全程保持固定折角不吃力。"
              ],
              callouts: [
                { joint: "rKnee", text: "双腿对称平稳推开", dx: -102, dy: -16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "最宽处停顿 1 秒夹紧",
              desc: "推到最宽处停顿 1 秒充分收紧上臀，屁股不要借着前倾抬离坐垫。",
              breath: "顶峰短促呼气收紧",
              bullets: [
                "上身保持安静不跟着前后晃动。",
                "每次做完周五和周一的组合，侧臀都会更饱满分担未来膝盖受力。"
              ],
              callouts: [
                { joint: "pelvis", text: "屁股稳贴坐垫不翘起", dx: 100, dy: -20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢控合拢不撞片",
              desc: "用 2 秒缓慢合拢双腿，差一指碰到底前接下一次外展。",
              breath: "控制合拢时吸气",
              bullets: [
                "保持核心微收，绝不借腰回弹。",
                "做满 15 次组休 45 秒。"
              ],
              callouts: [
                { joint: "waist", text: "慢控还原不撞配重片", dx: -104, dy: -16 }
              ]
            }
          ],
          faults: [
            {
              id: "torso_swing",
              label: "借腰前后晃",
              desc: "每次推开上半身都猛往前俯、回去又往后仰，变成腰在做功。",
              fix: "调轻一格重量到 20 kg，选好一个微前倾角度就锁死不动。"
            },
            {
              id: "fast_slam",
              label: "猛回弹撞片",
              desc: "推开就立刻彻底卸力让片砸到底。",
              fix: "默数「1 秒推、1 秒停、2 秒慢收」，质感完全不一样。"
            }
          ],
          gymTip: "和周一相同机器，周五换成微前倾角度更能练到裤腰下方的「微笑臀上缘」。",
          safetyNote: "如果前倾时觉得腰微微紧，直接切回「直背练侧臀」把后背靠稳椅背最安全。"
        },
        {
          id: "cable-kickback",
          num: "02",
          name: "龙门架站姿绳索后踢",
          setsReps: "3 × 15/侧",
          restSec: 45,
          weight: "5–7.5 kg + 踝带",
          equipment: "低位绳索 + 脚踝绑带 · 臀大肌上部（小屈膝）",
          apparatus: "cable_low",
          defaultView: { yaw: 1.12, pitch: 0.22, zoom: 1.0 },
          muscles: ["glutes"],
          muscleNote: "珊瑚色高亮臀大肌中上部；后踢腿保持直腿向后推，能有效雕塑翘臀而不弯折磨损右膝。",
          variants: [
            { id: "left", label: "左腿后踢" },
            { id: "right", label: "右腿后踢" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "扣稳踝带微俯身扶架",
              desc: "滑轮降到最低，给工作脚系好踝带；面向龙门架退一步，双手扶稳立柱，上身微前倾约 25°。",
              breath: "吸气收腹锁稳骨盆",
              bullets: [
                "支撑腿只需极轻微柔和（几乎直立，避免右腿支撑时膝盖折太多）。",
                "工作腿脚尖悬空微靠前，插片离开底座。"
              ],
              callouts: [
                { joint: "lHand", text: "双手扶稳架柱不晃动", dx: -98, dy: -28 },
                { joint: "lAnkle", text: "踝带扣在脚踝贴近地面", dx: 96, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "直腿斜后方 15° 踢出",
              desc: "保持脊柱中立不塌腰，以臀部发力把工作腿保持伸直向正后方偏外约 15° 平滑抬起。",
              breath: "向后踢出时呼气",
              bullets: [
                "只需踢起约 35°（到臀部绷紧最大处），不必猛往高甩。",
                "感觉是用脚后跟往斜后上方去推。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆正对前方勿翻髋", dx: -102, dy: -16 },
                { joint: "lFoot", text: "直腿略偏外 15° 后推", dx: 100, dy: 14 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "顶峰夹臀停顿 1 秒",
              desc: "在臀大肌最紧绷的高点停顿 1 秒，感受单侧上臀强烈收缩。",
              breath: "顶峰短暂呼气夹臀",
              bullets: [
                "下腰没有任何挤压折曲感。",
                "支撑腿如觉得右膝站着稍累，可调轻一档到 5 kg 或先只做右腿后踢。"
              ],
              callouts: [
                { joint: "waist", text: "下腰锁定勿跟着塌陷", dx: -100, dy: -32 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢控回放保持持续张力",
              desc: "用臀部控制慢慢把脚落回支撑脚旁（不撞片），流畅开始下一次。",
              breath: "慢速收回时吸气",
              bullets: [
                "一侧做满 15 次后可坐一会再换另一侧。",
                "全程右膝保持 0 痛感。"
              ],
              callouts: [
                { joint: "rKnee", text: "支撑腿近直立不深蹲", dx: 96, dy: 22 }
              ]
            }
          ],
          faults: [
            {
              id: "arch_back",
              label: "塌腰甩腿",
              desc: "踢太高导致腰窝深陷、靠腰椎甩动腿部。",
              fix: "把踢腿高度降一半，离地约 35–45 cm 夹紧臀峰就完全够了。"
            },
            {
              id: "pelvis_twist",
              label: "骨盆翻转",
              desc: "后踢时把髋骨顺势往上掀开转向侧面。",
              fix: "想象腰前两颗髋骨一直正对着龙门架柱子不动。"
            }
          ],
          gymTip: "养伤期特别留意：左腿后踢时右腿负责站立支撑——如果右腿单腿站着觉得右膝前侧微紧，就把脚下稍微往前踏一小步、改用极轻 5 kg，甚至改回坐在髋外展机上多加 2 组。",
          safetyNote: "确保支撑脚踩稳且右膝 0 痛感；绝不憋气硬踢。"
        },
        {
          id: "db-swing",
          num: "03",
          name: "单哑铃髋铰链摆荡（温和版）",
          setsReps: "3 × 15",
          restSec: 50,
          weight: "单只 5–6 kg（轻重量）",
          equipment: "单只轻哑铃 · 臀腿后链与温和燃脂",
          apparatus: "db_single",
          defaultView: { yaw: 1.25, pitch: 0.24, zoom: 1.04 },
          muscles: ["glutes", "hamstrings", "core"],
          muscleNote: "珊瑚色高亮臀肌、腘绳肌与核心；纯髋铰链摆荡几乎不弯曲膝盖（微屈锁定），代替深蹲来安全提升燃脂心率。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双脚略宽抱稳轻哑铃",
              desc: "双脚略宽于肩站稳，膝盖只保留极轻微缓冲（约 15° 锁定不再下蹲），双手紧握 5–6 kg 哑铃头下沿。",
              breath: "自然吸气绷紧腋下",
              bullets: [
                "养伤期先用 5–6 kg 轻哑铃或小壶铃，稳健而不猛。",
                "检查可调哑铃锁扣拧紧、擦干手汗。"
              ],
              callouts: [
                { joint: "lHand", text: "双手牢握轻哑铃上端", dx: 96, dy: 12 },
                { joint: "chest", text: "沉肩收腹平直背部", dx: -100, dy: -32 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "折髋伸髋平稳荡起",
              desc: "屁股后推将哑铃轻荡至两腿之间，随即平稳踩实脚跟、夹臀向前伸髋把哑铃荡向胸前高度。",
              breath: "伸髋摆起时呼气",
              bullets: [
                "注意是「向后折叠髋部」，不要屈膝蹲下去！",
                "手臂像绳索放松，只让髋部推动手腕。"
              ],
              callouts: [
                { joint: "pelvis", text: "夹臀伸髋推送哑铃", dx: -108, dy: -20 },
                { joint: "lHand", text: "摆至胸前齐高即止", dx: 98, dy: -26 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "齐胸高度短暂失重",
              desc: "哑铃荡到胸口齐高时全身站直呈稳定直立态，核心收紧不仰腰。",
              breath: "顶端短暂呼气稳控",
              bullets: [
                "不需要用力往高抡过头顶。",
                "站直那一瞬双膝保持自然舒展。"
              ],
              callouts: [
                { joint: "waist", text: "顶端收紧核心勿仰腰", dx: -102, dy: 12 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "等铃近胯再折髋后送",
              desc: "让哑铃顺势落下，等双手快碰到胯前最后一瞬再平稳向后推臀，膝盖角度不变。",
              breath: "折髋后摆时吸气",
              bullets: [
                "如右膝感到一点震动不适，立即跳过这项改去 0% 平地快走多走 5 分钟。",
                "3 组做完就会微微出汗。"
              ],
              callouts: [
                { joint: "pelvis", text: "铃近胯再向后送臀", dx: 98, dy: 20 }
              ]
            }
          ],
          faults: [
            {
              id: "arm_lift",
              label: "手臂硬举",
              desc: "髋部没怎么动，主要靠弯着胳膊或耸肩把哑铃抬起来。",
              fix: "把注意力放在臀部「往后顶、往前站直」去带动手臂。"
            },
            {
              id: "rounded_back",
              label: "圆背下放",
              desc: "下放时弯腰弓背，或不知不觉弯曲膝盖下蹲。",
              fix: "全程照侧面镜确认背部平直、小腿几乎垂直不动。"
            }
          ],
          gymTip: "如果健身房有 6 kg 彩色软壶铃，握着壶铃做更舒服；此动作属于“无痛才做”的进阶燃脂，若膝有疑虑可直接跳过。",
          safetyNote: "如果摆荡过程中右膝有任何牵扯痛，立刻停止，周五改做「04 单侧哑铃保持」+ 多走 5 分钟 0% 平地快走。"
        },
        {
          id: "suitcase-hold",
          num: "04",
          name: "单侧哑铃负重保持",
          setsReps: "3 × 30秒/侧",
          restSec: 40,
          weight: "单只 6–8 kg",
          equipment: "单只哑铃 · 侧腹核心（收紧腰线）",
          apparatus: "db_single",
          defaultView: { yaw: 0.35, pitch: 0.22, zoom: 1.04 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮躯干两侧腹斜肌与深层核心；全程静立抗侧屈，零膝盖屈伸、既收细侧腰又稳定骨盆。",
          variants: [
            { id: "left", label: "左手持铃" },
            { id: "right", label: "右手持铃" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "单手提铃留出腿侧空隙",
              desc: "先请旁人或架上直接拿稳一只 6–8 kg 哑铃垂在体侧（避免自己弯腰从地上猛提），离大腿留两指空隙直立站稳。",
              breath: "自然吸气站稳双脚",
              bullets: [
                "左右脚均匀分担体重，右膝完全自然伸直不紧绷。",
                "空闲一侧手轻放腰侧感知腹部绷紧。"
              ],
              callouts: [
                { joint: "lHand", text: "哑铃离腿留两指空隙", dx: 98, dy: 16 },
                { joint: "lShoulder", text: "双肩始终保持等高", dx: 96, dy: -36 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "对侧侧腹发力抗歪斜",
              desc: "哑铃会把身体往一侧拉斜，主动收紧另一侧的腹斜肌和核心，让双肩、双髋如天平般绝对水平。",
              breath: "顺畅深呼吸维持张力",
              bullets: [
                "头顶向上延展，就像头顶着一本书保持水平。",
                "持铃侧不要耸肩往上拎，也不要塌腰掉下去。"
              ],
              callouts: [
                { joint: "waist", text: "对侧腰腹绷紧对抗拉偏", dx: -106, dy: -16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "平稳对抗保持 30 秒",
              desc: "保持左右体重均匀踩实、躯干直立如标枪，匀速呼吸保持 30 秒。",
              breath: "平稳节奏呼吸 30 秒",
              bullets: [
                "这是训练「抗侧屈」，只会让侧腰更紧致，不会把腰练粗。",
                "握不稳或腰歪斜时提前放回架上。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆左右水平重心居中", dx: -102, dy: 20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "放回哑铃架平稳换手",
              desc: "完成一侧 30 秒后，直接放回哑铃架高度或坐上平凳再安全放下，交换另一只手平衡练完两侧。",
              breath: "放稳后长呼气放松",
              bullets: [
                "养伤期尽量从哑铃架直接拿取与放回，避免深蹲捡地上哑铃。",
                "两侧各 30 秒算 1 整组。"
              ],
              callouts: [
                { joint: "rShoulder", text: "换手保持同一标准对线", dx: -104, dy: -32 }
              ]
            }
          ],
          faults: [
            {
              id: "side_lean",
              label: "向负重侧歪斜",
              desc: "提着哑铃的一边肩膀越垂越低，或反过来把身体夸张歪向空手侧。",
              fix: "面对镜子做，盯住锁骨连线和裤腰带必须与镜面底边绝对平行。"
            },
            {
              id: "shrug",
              label: "耸肩提腕",
              desc: "把持铃侧肩膀往耳朵上提，甚至微屈手肘拿着。",
              fix: "持铃手彻底伸直沉肩，像提着一袋水自然垂下，功课交给核心。"
            }
          ],
          gymTip: "站在哑铃架正前方做最省事，拿放不用蹲下弯膝，零伤膝风险。",
          safetyNote: "拿放较重哑铃请直接放回哑铃架第二层位置，不要深蹲弯腰放到地上。"
        }
      ]
    }
  ];

  var HOME_EXERCISES = [
    {
      id: "home-bed-slr",
      num: "H1",
      isHomeRehab: true,
      name: "仰卧直腿抬高（护膝开机 · 垫/床通用）",
      setsReps: "2 × 15/侧 · 约 2 分钟",
      restSec: 20,
      weight: "自重 · 自家瑜伽垫或偏硬床面",
      equipment: "自家瑜伽垫/偏硬床面仰卧 · 零压迫激活股四头肌内侧头（护膝康复）",
      apparatus: "home_bed",
      defaultView: { yaw: 1.05, pitch: 0.34, zoom: 1.04 },
      muscles: ["quads"],
      muscleNote: "珊瑚色高亮大腿前侧肌肉；晚上铺自家干净瑜伽垫躺平做比软床更稳、更护腰，完全不需要碰健身房公用垫子！",
      variants: [
        { id: "right", label: "右腿优先（护膝）" },
        { id: "left", label: "左腿平衡" }
      ],
      phases: [
        {
          code: "01",
          tag: "01 / 准备",
          title: "仰卧垫/床曲一膝踩稳、伤腿伸直",
          desc: "平躺在自家瑜伽垫或偏硬床垫上（床垫做时可垫低枕头），双手掌心向下放松贴在身侧；非练习侧膝盖弯曲脚踩实表面护腰，工作腿完全伸直放平。",
          breath: "自然放松吸气",
          bullets: [
            "务必把脚尖先向回勾向自己、同时想象膝盖窝轻往下压稳垫面，把大腿前侧绷成直棍。",
            "这招是骨科医生最常推荐的居家护膝开机动作。"
          ],
          callouts: [
            { joint: "rKnee", text: "练习腿彻底伸直绷紧股四头肌", dx: 96, dy: -22 },
            { joint: "lKnee", text: "另一腿曲膝踩实稳定骨盆护腰", dx: -98, dy: -20 }
          ]
        },
        {
          code: "02",
          tag: "02 / 抬腿",
          title: "直腿慢抬至齐屈膝大腿高度",
          desc: "保持膝盖像上了夹板一样绝不打弯，脚尖继续稳稳勾住，靠大腿前侧缓慢把整条直腿抬高到约 35°–45°（和另一条曲起的膝盖差不多高即可）。",
          breath: "缓慢抬腿时呼气",
          bullets: [
            "千万不用抬高到垂直 90°！超过 45° 反而失去张力、还容易腰酸。",
            "抬升全程约 2 秒匀速，靠自己控制绝不甩腿。"
          ],
          callouts: [
            { joint: "rFoot", text: "勾住脚尖抬到约 40° 齐对侧膝高度", dx: 98, dy: -16 }
          ]
        },
        {
          code: "03",
          tag: "03 / 停顿",
          title: "高点稳控 2 秒感受膝上方微酸",
          desc: "在齐平对侧大腿的舒适高度停住 2 秒不动，会清楚感觉到右膝正上方内侧肌肉微微发酸收紧，而膝盖正前方凸起处完全 0 痛感。",
          breath: "顶端停顿平稳呼吸",
          bullets: [
            "头和肩膀全程舒服贴靠在表面或低枕上，不要抬头偷看脚尖以免脖子酸。",
            "这 2 秒静止控制正是「稳住髌骨、消除摩擦」最有效的一瞬间。"
          ],
          callouts: [
            { joint: "head", text: "头颈舒适贴稳不悬空借力", dx: -100, dy: -24 }
          ]
        },
        {
          code: "04",
          tag: "04 / 还原",
          title: "慢放轻触垫/床后接下一回",
          desc: "花 2–3 秒控制着慢慢放下直腿直至脚后跟轻碰或悬停 1 厘米，不要重力砸下去，每侧 15 次共 2 组后立刻接死虫式。",
          breath: "控制下放时吸气",
          bullets: [
            "整套居家护膝 + 马甲线流程以它开头，只花约 2 分钟就能稳稳唤醒右膝保护肌。",
            "每周选 3–4 个晚上在家练，和健身房护膝计划完美互补。"
          ],
          callouts: [
            { joint: "waist", text: "下腰轻贴表面，不用憋气硬拱腰", dx: -102, dy: 16 }
          ]
        }
      ],
      faults: [
        {
          id: "knee_bend",
          label: "抬起时膝盖跟着弯了",
          desc: "刚一离地膝盖就不自觉微微弯曲，既练不到护膝的内侧肌肉又可能牵扯肌腱。",
          fix: "抬之前先做 1 次「大腿前侧绷硬、膝窝往下压平」再勾脚整体抬起。"
        },
        {
          id: "lift_head",
          label: "抬头盯脚把脖子累酸",
          desc: "做的时候习惯把头抬起去看腿抬多高，做完脖子前侧比腿还酸。",
          fix: "视线看向天花板，用另一条弯着放稳的腿高度做参照，头放松贴稳。"
        }
      ],
      gymTip: "在自己家干净瑜伽垫上躺平练其实比软床更容易让下腰贴实；如果哪晚特别累，直接躺在偏硬床垫上花 3 分钟做完它也很好。",
      safetyNote: "全程右膝痛感必须为 0；若勾脚绷直瞬间膝盖正前有刺痛，立刻降低抬高幅度或暂停当天直腿抬高。"
    },
    {
      id: "home-dead-bug",
      num: "H2",
      isHomeRehab: true,
      name: "仰卧死虫式 Dead Bug（收平小腹 · 马甲线）",
      setsReps: "3 × 10–12 次交替 · 约 2.5 分钟",
      restSec: 30,
      weight: "自重 · 自家瑜伽垫",
      equipment: "自家瑜伽垫仰卧 · 深层腹横肌与马甲线（零跪地零压膝）",
      apparatus: "home_mat",
      defaultView: { yaw: 1.02, pitch: 0.36, zoom: 1.04 },
      muscles: ["core"],
      muscleNote: "珊瑚色高亮深层腹横肌与马甲线全段；这是公认对女生小肚子最有效、对腰椎与膝盖最友好的黄金马甲线动作！",
      variants: [
        { id: "standard", label: "标准对侧伸展" },
        { id: "high_leg", label: "45° 高脚护腰降阶" }
      ],
      phases: [
        {
          code: "01",
          tag: "01 / 准备",
          title: "屈膝 90° 桌板腿、双臂指天花板",
          desc: "仰卧在自家瑜伽垫上，双腿抬起呈 90° 像坐在隐形椅子上（大腿竖直、小腿平行地面），双手臂伸直指着天花板；先吐气把下腰死死压实紧贴瑜伽垫。",
          breath: "深呼气扣紧肋骨贴实后腰",
          bullets: [
            "手伸进去摸后腰应该完全插不进手指缝，这就是「死虫式不伤腰」的开关。",
            "双膝呈轻松 90° 悬空，完全不承重不磨膝盖。"
          ],
          callouts: [
            { joint: "waist", text: "呼气把下腰死死贴紧垫面不留缝", dx: -102, dy: 14 },
            { joint: "rKnee", text: "大小腿呈 90° 悬空桌板位", dx: 96, dy: -22 }
          ]
        },
        {
          code: "02",
          tag: "02 / 伸展",
          title: "吐气贴紧腰、缓慢伸出对侧手脚",
          desc: "保持不动的另一侧手臂与屈膝腿稳稳定在原位，同时像慢动作一样把「左手臂向头顶后方落」与「右腿向前方伸直」同步推出去。",
          breath: "手脚往外延伸时慢呼气",
          bullets: [
            "重点看动作：伸的是「左手 + 右腿」或「右手 + 左腿」交叉同步动！",
            "如果你一伸低就觉得腰要离地，切换上方「45° 高脚护腰降阶」往斜上方伸一样超练马甲线。"
          ],
          callouts: [
            { joint: "rFoot", text: "脚跟轻柔远伸悬空不砸垫", dx: 98, dy: 12 },
            { joint: "lHand", text: "对侧手臂同步向头后方延伸", dx: -96, dy: -24 }
          ]
        },
        {
          code: "03",
          tag: "03 / 控腹",
          title: "末端控腹停留 1 秒不拱腰",
          desc: "在手脚接近垫面但仍离垫约 5–10 厘米的位置停住 1 秒，肚子保持平扁内收像穿上隐形束腰，后腰依然稳稳贴紧瑜伽垫。",
          breath: "末端停顿继续微微收肚吐气",
          bullets: [
            "此刻下腹和小腹深层会强烈酸紧，这就是把小肚腩收平的核心张力。",
            "脖子与肩膀全程舒展靠在垫上不发紧。"
          ],
          callouts: [
            { joint: "waist", text: "腹部收扁，后腰绝不能翘起来", dx: -102, dy: -18 }
          ]
        },
        {
          code: "04",
          tag: "04 / 收回",
          title: "吸气稳控收回 90° 桌板准备换边",
          desc: "用核心力量拉着「左手 + 右腿」慢慢回到起始 90° 桌板位，再换「右手 + 左腿」伸出去；左右各算 1 次共做 10–12 次/组。",
          breath: "收回原位时轻柔吸气",
          bullets: [
            "节奏宁慢勿快，3 组做完只需约 2 分半钟，整个腹部暖呼呼的。",
            "和周三健身房站姿帕洛夫推举正好对称巩固马甲线。"
          ],
          callouts: [
            { joint: "lKnee", text: "两侧交替节奏稳而不猛甩", dx: 96, dy: -20 }
          ]
        }
      ],
      faults: [
        {
          id: "arch_back",
          label: "伸腿时下腰拱起悬空",
          desc: "腿一往远处伸，腰椎立刻脱离瑜伽垫往上拱出一道大缝，变成练腰肌越练腰越痛。",
          fix: "先把腿伸出的高度调高成 45° 斜向上，只要感觉腰微松立刻停在当前角度收回。"
        },
        {
          id: "fast_drop",
          label: "手脚乱甩砸向垫面",
          desc: "不数节拍快速来回乱踢，甚至脚后跟直接砸回垫子上借弹性。",
          fix: "心里默数「伸出去 2 秒、停 1 秒、收回来 2 秒」，脚跟全程悬空不落地。"
        }
      ],
      gymTip: "如果总是忘记哪边动，先把左手和右腿配合练顺 5 次再换边练，熟练后就会像条件反射一样顺畅。",
      safetyNote: "全仰卧零膝盖压迫；伸直的那条腿全程温柔悬空，右膝 0 负担。"
    },
    {
      id: "home-plank",
      num: "H3",
      isHomeRehab: true,
      name: "直腿肘撑平板支撑（全腹收紧 · 严禁跪膝）",
      setsReps: "2–3 × 30–40 秒 · 约 2 分钟",
      restSec: 30,
      weight: "自重 · 自家瑜伽垫（直腿不跪膝）",
      equipment: "自家瑜伽垫俯撑 · 收紧整圈腹壁与深层马甲线（全程直腿悬空护膝）",
      apparatus: "home_mat",
      defaultView: { yaw: 1.08, pitch: 0.24, zoom: 1.02 },
      muscles: ["core", "shoulders", "glutes"],
      muscleNote: "珊瑚色高亮全腹核心、肩稳与臀部协防区；直腿支撑让两个膝盖全程完全悬空远离垫子，绝不做伤膝的跪姿平板！",
      variants: [
        { id: "elbow", label: "直腿肘撑（标准）" },
        { id: "high", label: "直臂手撑（进阶）" }
      ],
      phases: [
        {
          code: "01",
          tag: "01 / 准备",
          title: "肘置肩下直腿踩实脚尖",
          desc: "趴在自家瑜伽垫上，两小臂平行或双手轻扣放前，让手肘正好落在肩膀正下方；双脚脚尖稳稳踩在垫面上并把膝盖完全伸直离开垫面。",
          breath: "自然吸气准备绷紧全身",
          bullets: [
            "护膝红线：绝对不可以双膝跪在垫上撑！必须直腿只用脚尖着地。",
            "如果觉得撑满 30 秒还太累，宁可拆成 3 × 20 秒或改双手扶稳床沿做上斜直腿平板。"
          ],
          callouts: [
            { joint: "lElbow", text: "肘在肩膀正下方撑实不耸肩", dx: -96, dy: -22 },
            { joint: "rKnee", text: "全程直腿悬空离开垫面、绝不跪膝", dx: 96, dy: 14 }
          ]
        },
        {
          code: "02",
          tag: "02 / 撑起",
          title: "肚脐向内收紧、头臀脚一条线",
          desc: "小臂微微往下推垫子让肩胛稳定，同时肚脐用力向脊柱内收、臀部稍微夹紧，整个人从后脑勺到脚后跟拉成一条笔直的斜坡木板。",
          breath: "撑起瞬间有力吐气扣紧腰腹",
          bullets: [
            "眼睛自然往下看两手中间的前方垫面，不要抬头向前仰看脖子。",
            "夹紧一点点屁股就能瞬间替下腰分担压力。"
          ],
          callouts: [
            { joint: "waist", text: "核心内收、屁股轻夹稳住一条线", dx: 96, dy: -22 }
          ]
        },
        {
          code: "03",
          tag: "03 / 稳控",
          title: "匀速微呼吸稳住 30–40 秒",
          desc: "保持姿势一动不动约 30–40 秒，注意保持正常鼻吸口呼小喘气，不要憋死气憋到脸红头胀。",
          breath: "小口匀速呼吸维持肚皮紧绷",
          bullets: [
            "感觉整个腹部像一圈紧实钢箍包裹住腰线，微微发抖也是正常发力信号。",
            "只要出现「腰酸顶过肚子酸」或撑不住开始塌腰，立刻停下来休息，宁少勿塌！"
          ],
          callouts: [
            { joint: "chest", text: "前臂推稳垫子保持上背饱满", dx: -100, dy: -24 }
          ]
        },
        {
          code: "04",
          tag: "04 / 收势",
          title: "控制先收腹稳步卸力结束",
          desc: "倒计时结束后先平稳屈一侧脚落地坐回或翻身休息 30 秒，准备下一组；2–3 组加起来总共只要 2 分钟。",
          breath: "落地放松深呼吸恢复",
          bullets: [
            "结束后不要猛地用右膝先撞到垫子上跪倒！可先侧身贴垫或直接先放胯再收腿。",
            "直腿平板能把刚刚死虫式激活好的深层腹肌牢牢锁紧塑型。"
          ],
          callouts: [
            { joint: "pelvis", text: "收势先稳住核心再轻柔撤腿", dx: 96, dy: 18 }
          ]
        }
      ],
      faults: [
        {
          id: "sag_hips",
          label: "塌腰掉胯拉扯腰椎",
          desc: "腹部松掉了，骨盆往下掉塌成圆弧凹桥，撑完肚子没感觉、后腰反而疼。",
          fix: "立刻夹紧屁股并用嘴用力往里「哼」吐气收脐，宁可缩短为每次 20 秒高质量支撑。"
        },
        {
          id: "pike_hips",
          label: "高高撅屁股躲发力",
          desc: "撑累了忍不住把屁股高高顶成三角形偷懒，变成靠肩膀硬扛。",
          fix: "照侧镜或自己感觉一下：肚脐高度别超过肩膀连线，保持平直一条坡。"
        }
      ],
      gymTip: "如果家里刚开始撑 30 秒有点吃力，可以用「直腿手撑」扶在床沿或沙发扶手（越倾斜越轻松），既能直腿护膝、又精准练马甲线！",
      safetyNote: "严禁换成跪姿撑垫以免右膝正面直接受压疼痛；撤腿结束时请轻柔侧身卸力。"
    },
    {
      id: "home-half-crunch",
      num: "H4",
      isHomeRehab: true,
      name: "半程仰卧卷腹（雕上腹马甲线 · 可选 1 分钟）",
      setsReps: "2 × 15 次 · 约 1 分钟",
      restSec: 25,
      weight: "自重 · 自家瑜伽垫",
      equipment: "自家瑜伽垫仰卧 · 腹直肌上部雕刻（半程不坐起护腰护颈）",
      apparatus: "home_mat",
      defaultView: { yaw: 1.04, pitch: 0.34, zoom: 1.04 },
      muscles: ["core"],
      muscleNote: "珊瑚色高亮肚脐上方上腹区；只把上背卷起来像卷地毯，比传统仰卧起坐护腰十倍，还能清晰雕出两条马甲线竖沟！",
      variants: null,
      phases: [
        {
          code: "01",
          tag: "01 / 准备",
          title: "屈膝踩垫双手轻贴大腿前侧",
          desc: "仰卧在家中瑜伽垫上，双膝温和弯曲约 80°–90° 双脚平踩垫面（右膝舒适无压即可），两手掌心轻贴在大腿前侧中段准备向前滑动。",
          breath: "吸气下压腰背放松脖子",
          bullets: [
            "千万不要双手抱住后脑勺！手搭在大腿上前滑能自动阻止你去拽脖子。",
            "下巴和锁骨中间虚夹住一颗小苹果或握拳的距离。"
          ],
          callouts: [
            { joint: "lKnee", text: "双脚平踩垫面，右膝放松无受力", dx: 96, dy: -22 },
            { joint: "rHand", text: "双手轻贴大腿前做滑动标尺", dx: 92, dy: 18 }
          ]
        },
        {
          code: "02",
          tag: "02 / 卷起",
          title: "吐气收肋将肩胛骨轻轻卷离垫",
          desc: "用上腹的力量把胸口像卷手帕一样向前向骨盆卷曲抬起，双手顺着大腿慢慢向上滑向膝盖，只需要让肩膀和肩胛骨离开垫面约 10–15 厘米即可。",
          breath: "向上卷起时短促干净呼气",
          bullets: [
            "看仔细：后腰全程纹丝不动死死贴在瑜伽垫上，不需要整个坐起来！",
            "卷到「手掌边缘碰到膝盖」就已经是满分幅度。"
          ],
          callouts: [
            { joint: "chest", text: "只需把肩胛骨顺滑卷离垫面", dx: -100, dy: -24 }
          ]
        },
        {
          code: "03",
          tag: "03 / 挤腹",
          title: "指尖轻触膝盖停顿 1 秒挤上腹",
          desc: "指尖或手掌轻摸到膝盖前方瞬间停顿 1 秒，感受肋骨下缘往下狠狠贴向骨盆挤压肚脐上方的两束腹肌。",
          breath: "高点吐尽余气挤压",
          bullets: [
            "短短 1 分钟做 2 × 15 次，马甲线竖线的上缘会立刻紧实收口。",
            "脖子保持轻松跟随着胸口一起卷起，不要先猛甩头。"
          ],
          callouts: [
            { joint: "waist", text: "聚焦肚脐上方两条马甲线挤紧", dx: -102, dy: 12 }
          ]
        },
        {
          code: "04",
          tag: "04 / 还原",
          title: "吸气慢放肩背贴回但不猛砸",
          desc: "控制着放慢约 1.5–2 秒让肩胛骨重新轻轻落回垫面，感受腹部仍存一点点余张力再接下一次。",
          breath: "缓慢回落时吸气",
          bullets: [
            "最后这一项属于可选收尾，如果当晚精神好顺手做完，一整套只要 7 分钟左右。",
            "练完不用另外拉伸肚子，站起来喝半杯水安心睡个美容觉！"
          ],
          callouts: [
            { joint: "head", text: "回落轻轻靠垫，下巴不紧拽缩紧", dx: -96, dy: -20 }
          ]
        }
      ],
      faults: [
        {
          id: "neck_pull",
          label: "抱头拽脖子借力起身",
          desc: "双手扣在后脑勺拼命向前抠，结果卷完肚子几乎无感，颈椎和喉咙两侧又酸又僵。",
          fix: "双手乖乖沿着大腿滑向膝盖，眼睛始终斜看前方天花板交界处不动脖子。"
        },
        {
          id: "full_situp",
          label: "用腰甩起变成全坐起",
          desc: "猛一甩手直接整个背立直坐起来贴到膝盖，下腰猛抬离垫子代偿，极易累腰。",
          fix: "下腰始终像胶水粘在垫面上不抬起，肩胛离开垫面 10–15 cm 就够酸了。"
        }
      ],
      gymTip: "如果偶尔曲着右膝踩地觉得微绷，把双脚稍微往前放远半步（让膝盖弯得更缓一点）就完全没压力。",
      safetyNote: "颈部有任何紧张时把舌尖轻抵上颚能立刻放松颈前深层屈肌。"
    }
  ];

  function getTotalCount() {
    var total = 0;
    for (var i = 0; i < DAYS.length; i++) {
      total += DAYS[i].exercises.length;
    }
    return total;
  }

  function getWarmupCount() {
    var total = 0;
    for (var i = 0; i < DAYS.length; i++) {
      if (DAYS[i].warmups) total += DAYS[i].warmups.length;
    }
    return total;
  }

  return {
    profile: {
      gender: "女生",
      heightCm: 158,
      startJin: 105,
      targetJin: 90,
      bmiHealthyFloorJin: 92.4,
      bmrKcal: 1230,
      tdeeRange: "1700–1780 kcal",
      intakeRange: "1350–1480 kcal"
    },
    days: DAYS,
    homeRehab: HOME_EXERCISES[0],
    homeExercises: HOME_EXERCISES,
    totalCount: getTotalCount(),
    warmupCount: getWarmupCount(),
    homeCount: HOME_EXERCISES.length
  };
})();
