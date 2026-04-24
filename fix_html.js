const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

// Use a regex to find the start and end of the mess
// We know it starts after the first Major Arcana set and ends before the interaction script.
const startMarker = 'The World", type: "Major", keywords: ["完成", "圆满", "集成", "旅行"], image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400", upright: "圆满结束，获得了全面的成功。", reversed: "接近成功但功亏一篑，事情尚未尘埃落定。", poetic_message: "舞者在圆环中永恒旋转，宇宙在你每一次呼吸中彻底合一。", image_prompt: "A dancing figure framed by a laurel wreath, cosmic harmony.", upright_detailed: "恭喜你，你已经走到了愚者旅程的终点。所有的碎片都已经拼成了完整的版图。", reversed_detailed: "逆位意味着你已经看到了终点线，但却在最后几步感到了疲惫或犹豫。" },';
const endMarker = 'const RANKS =';

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
    console.error('Markers not found');
    process.exit(1);
}

const before = content.substring(0, startIndex + startMarker.length);
const after = content.substring(endIndex);

const middle = `
        ];

        const SUITS = [
            { key: 'Wands', name: '权杖', attr: '火', baseKeywords: ['行动', '直觉', '创造', '愿景'], img: 'https://images.unsplash.com/photo-1596708149463-8411e9dd77ad' },
            { key: 'Cups', name: '圣杯', attr: '水', baseKeywords: ['情感', '直觉', '关系', '爱'], img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2' },
            { key: 'Swords', name: '宝剑', attr: '风', baseKeywords: ['心智', '决断', '冲突', '逻辑'], img: 'https://images.unsplash.com/photo-1620138546344-7b2c38516dee' },
            { key: 'Pentacles', name: '钱币', attr: '土', baseKeywords: ['物质', '稳定', '丰收', '实际'], img: 'https://images.unsplash.com/photo-1599839619722-397514112634' }
        ];

        `;

fs.writeFileSync('index.html', before + middle + after);
console.log('File fixed successfully');
