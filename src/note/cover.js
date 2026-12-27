/** 만화 장의 잡지 표지. 제호 앞에 첫 장의 캐릭터가 그대로 서 있습니다. 가로를 37로 나눈 칸으로 그립니다. */
import { buddy } from './ink.js';
export function cover(x, w, h, s, c) {
  const u = w / 37, hot = c.parentElement.matches(':hover'), t = performance.now() / 1000;
  buddy(x, 18.6 * u, 30.6 * u, 11 * u, s, { w: 0.1, limb: '#ffffff', mood: hot ? 'glad' : 'calm', blink: t % 4.3 < 0.16 ? 1 : 0, hands: hot ? [[-1.38, 0.62], [1.36, -0.62]] : [[-1.36, 0.7], [1.4, 0.64]], feet: [[-0.5, 1.6], [0.56, 1.57]] });
}
