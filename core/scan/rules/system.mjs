// system — SOC-21。
//
// 前提：只判源码里「页面已经公开展示在场状态」这一事实，再看有没有给隐身/下线出口。
// 在场信号认：在线 / online、刚刚活跃 / 当前活跃、在线圆点（绿点、presence-dot、status-dot）。
//
// 明确不判：
//   - 「在线客服」「在线文档」这类把「在线」当产品名用的文案会先排除；
//   - 只有头像、没有状态文字/类名的设计——看不出是否在暴露在场信息；
//   - 隐身入口放在设置深处、或需要登录后才出现——静态源码看不到，只按本页有没有写来判；
//   - 实时协作类产品是否**应该**全员可见在线，那是产品取舍，本条只给建议。

const PRESENCE = /在线|刚刚活跃|当前活跃|活跃状态|\bonline\b|presence-(?:dot|indicator|status)|\bstatus-(?:online|dot)\b|\bgreen-dot\b|绿点/gi;
const ONLINE_NOUN = /^在线(?:客服|文档|课程|咨询|支付|学习|商店|工具|服务|游戏|办公|教育)/;
const HIDE = /隐身|下线|\boffline\b|\binvisible\b|勿扰/i;

export const rules = [
  {
    id: 'SOC-21',
    run(ctx) {
      if (!ctx.isHtml) return ctx.skip('SOC-21', '不是 HTML，看不到在场状态与设置入口');

      // <head>/<title> 里的「在线状态」是在描述页面，不是在展示某人的在场；等长抹掉以保留行号
      const scope = ctx.masked.replace(/<head\b[\s\S]*?<\/head>/gi, (c) => c.replace(/[^\n]/g, ' '));

      let first = null;
      let preferred = null; // 有面向用户的文字时优先用它举例，别拿类名当证据
      for (const m of scope.matchAll(PRESENCE)) {
        const tail = scope.slice(m.index, m.index + 4);
        if (ONLINE_NOUN.test(tail)) continue; // 「在线文档」不是在场状态
        if (!first) first = m;
        if (!preferred && /^(?:在线|刚刚活跃|当前活跃|活跃状态|绿点)$/.test(m[0])) preferred = m;
      }
      if (!first) return ctx.skip('SOC-21', '页面没有显示在场状态，无需隐身入口');
      if (HIDE.test(scope)) return; // 已有隐身/下线出口，不命中

      const picked = preferred || first;
      const raw = picked[0];
      const signal = raw.length > 20 ? `${raw.slice(0, 19)}…` : raw;
      ctx.push(
        ctx.lineAt(picked.index),
        'SOC-21',
        `建议提供隐身或下线入口：页面已显示「${signal}」这类在场状态，用户无法选择不被看见`,
      );
    },
  },
];
