// 내용이 많아졌을 때를 미리 보는 예시입니다. 실제 사이트에는 들어가지 않습니다.
import { noteContext } from '../lib/site';
const day = (i: number) => new Date(Date.UTC(2026, 11, 20) - i * 6 * 864e5).toISOString().slice(0, 10);
const TITLES: Record<string, string[]> = {
  portfolio: ['영화제 포스터', '카페 봉투', '그림책 표지', '음반 표지', '명함', '포장지', '연극 포스터', '글자 연작', '달력', '엽서', '전시 도록', '간판'],
  sketchbook: ['밤바다', '언덕', '화분', '달', '들판', '사람들', '가위질', '버스 안', '비 오는 날', '고양이', '신발', '창문'],
  comics: ['얼룩', '낮잠', '비밀', '산책', '우산', '점심', '꿈', '편지', '달리기', '그림자', '빵집', '정류장', '선풍기', '눈사람'],
  writing: ['잉크를 고르는 일', '새 공책을 샀다', '작업실을 옮기며', '선이 삐뚤어도', '마감 전날', '오래된 스케치북', '비 오는 날의 종이', '연필깎이', '다시 그리기', '겨울 준비', '첫 번째 의뢰', '손이 느린 사람'],
};
/** counts만큼 채운 공책. 모자라는 만큼은 있는 예시를 되풀이해서 보여 줍니다. */
export async function manyContext(counts: Record<string, number>, long = false) {
  const c: any = await noteContext(), base = c.items;
  const items = (k: string) => {
    const list = base(k), n = counts[k]; if (!n || !list.length) return list;
    const out = Array.from({ length: n }, (_, i) => ({ ...list[i % list.length], title: TITLES[k][i % TITLES[k].length], date: day(i), sample: true }));
    // 첫 만화와 첫 글은 길게 이어지는 예시로 엽니다.
    if (long && k === 'comics') out[0] = { ...out[0], id: 'long', title: '긴 만화' };
    if (long && k === 'writing') out[0] = { ...out[0], id: 'long', title: '긴 글', summary: '글이 길어지면 이렇게 보입니다.' };
    return out;
  };
  const about = '<p>그림과 디자인을 하고, 만화를 그리고, 글을 씁니다.</p>' + '<p>소개가 길어지면 쪽지가 아래로 길어지고, 화면보다 길어진 만큼은 스크롤해서 읽습니다. 이 문단은 길이를 보여 주려고 되풀이한 예시입니다.</p>'.repeat(6);
  return { ...c, items, common: long ? { ...c.common, note: { ...c.common.note, about } } : c.common };
}
const LINES = ['이 글은 내용이 길어졌을 때를 보여 주는 예시입니다. 공책에는 제목과 한 줄 요약만 놓이고, 누르면 이렇게 종이 한 장이 펼쳐집니다.', '글이 화면보다 길면 종이가 아래로 이어집니다. 줄무늬와 왼쪽 세로줄도 함께 길어지기 때문에 끊긴 자리가 보이지 않습니다.', '왼쪽 위의 돌아가기 버튼은 스크롤해도 그 자리에 남아 있습니다. 어디까지 읽었든 바로 공책으로 돌아갈 수 있습니다.', '문단 사이에는 그림을 넣을 수 있습니다. 그림의 크기와 자리는 Web Studio에서 정합니다.'];
const pos = { col: 7, span: 12 }, img = (src: string, i: number) => ({ id: `im${i}`, type: 'image', src, s: { mt: 40, ...pos } });
const end = (kind: string) => [...(kind === 'comics' ? [{ id: 'vo', type: 'vote', s: { mt: 72, ...pos }, m: { mt: 48 } }] : []), { id: 'co', type: 'comments', s: { mt: 72, ...pos }, m: { mt: 56 } }];
export const longItem = (kind: 'comics' | 'writing') => {
  const body = kind === 'writing'
    ? Array.from({ length: 5 }, (_, i) => [{ id: `tx${i}`, type: 'text', tag: 'p', html: LINES.map((t) => `<p>${t}</p>`).join(''), s: { mt: i ? 24 : 48, ...pos } }, ...(i < 4 ? [img(['sample-sea.webp', 'sample-hills.webp', 'sample-moon.webp', 'sample-field.webp'][i], i)] : [])]).flat()
    : [{ id: 'im', type: 'images', layout: 'stack', srcs: ['a-1', 'a-2', 'a-3', 'a-4', 'b-1', 'b-2', 'b-3', 'a-1', 'a-3', 'b-2', 'a-2', 'b-1', 'a-4', 'b-3'].map((x) => `sample-comic-${x}.webp`), s: { mt: 56, gap: 20, ...pos }, line: { type: 'pen', width: 2.8 } }];
  return { id: 'long', collection: kind, title: kind === 'writing' ? '긴 글' : '긴 만화', date: '2026-12-20', summary: '내용이 길어졌을 때의 예시입니다.', role: '', cover: '', sample: true,
    sections: [{ id: 'se', type: 'section', paper: '', s: { pt: 80, pb: 140 }, m: { pt: 48, pb: 100 }, children: [{ id: 'ti', type: 'title', s: { size: 84, ...pos }, m: { size: 56 } }, { id: 'me', type: 'meta', s: { mt: 12, ...pos } }, ...body, ...end(kind)] }] };
};
