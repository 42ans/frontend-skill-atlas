# 被闸门挡下的候选 — Refactoring UI（本代理域：layout + space，覆盖 RU-LY-* 与 RU-SP-*）

来源：Adam Wathan & Steve Schoger, *Refactoring UI*。页码为 `extracts/refactoring-ui/text/pages.jsonl` 的 PDF 页码。
闸门 = `atlas/_PILOT.md` §2 五问：1 谁说的 / 2 在哪 / 3 原话主张是什么 / 4 有没有加戏 / 5 与其他来源冲突吗。

**共挡下 7 条。** 下表按页码排序。

| 页码 | 原文（逐字） | 违反 | 挡下原因 |
| --- | --- | --- | --- |
| p.10 | “Hell, you might not even need that other stuff anyways — it worked for Google.” | 第 3 问 | 这是调侃式旁白，没有可转述的主张。「Google 也没做」不能推出任何关于界面的断言，转述出来的每一句都是我们自己加的。 |
| p.12 | “one trick Jason Fried of Basecamp likes to use is to design on paper using a thick Sharpie” | 第 3 问 | 主张是「某人在纸上用粗马克笔画」，对象是人的工作流，不是界面属性；落不成「把 X 改成 Y」，也无法写进《体征》。 |
| p.23 | “in practice, you really just need to pay attention to how different colors feel to you” | 第 3 问（兼第 5 问） | 主张不可检验、没有边界：任何取色结果都能被这句话解释，等于没有约束。且与同书 p.29「从预先挑好的 8–10 个色阶中选」形成张力，两处都讲「怎么选颜色」，无法在不裁决的情况下并置。 |
| p.25 | “A large border radius starts to feel more playful” | 第 4 问 | 原话是感受性描述，中文一落笔就会变成「圆角越大越活泼」的因果，把「starts to feel」升级成规律；而且「活泼」写不进《体征》。 |
| p.26 | “a great way to simplify the decision is to take a look at other sites used by the people who want to reach” | 第 3 问 | 建议没有对象边界（看哪些站、看哪一层），转述成「参考同类产品」等于把原话的限定全部丢掉，剩下的句子对生成界面没有任何可执行含义。 |
| p.58 | “This works anywhere you need to balance elements that have different weights.” | 第 4 问 | 原话自带 “anywhere”，照搬就是把某情境写成「总是」；而 p.57 给出的例子只有图标配文字一种。照抄违规，收窄又变成了我们的判断，只能扔。 |
| p.71 | “Jumping from 12px to 16px is an increase of 33%!” | 第 3 问 | 这是为 25% 规则服务的算术例证，不是独立主张。单独立条会把「尺度要照顾相邻差」这件事拆碎（该主张已在 RU-SP-04 内用完整句承载）。 |

---

## 附：通过闸门、但不在本代理域内（未计入上表 7 条）

这些候选五问都过，只是域属于 typography / color / system / component / depth，应由 `RU-TY-*` `RU-CL-*` `RU-DP-*` 的代理处理。留档以免重复劳动。

| 页码 | 内容 | 应属域 |
| --- | --- | --- |
| p.38–41 | 别让字号独自承担层级；两个颜色、两个字重通常够用；UI 文本不用 400 以下字重 | typography / color |
| p.42–44 | 彩色背景上不要用灰色文字制造层级，改用手挑同色相、调饱和度与明度 | color |
| p.48–51 | 标签是最后手段：能靠格式或上下文说明就不加标签；确需标签时按辅助内容处理 | typography |
| p.54–55 | 语义元素不决定视觉样式，标题该小就小 | system |
| p.56–59 | 用对比补字重、用字重补对比 | color / depth |
| p.60–62 | 一页一个主操作，次要与三级操作依次减弱；破坏性操作不是主操作时降级 | component |
