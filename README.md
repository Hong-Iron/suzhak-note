# Zeroin 공책 (2안)

Zeroin 사이트의 두 번째 시안입니다. 보는 곳: https://smash-univ.app/suzhak-note/

- PC에서는 아래에서 위로, 휴대폰에서는 오른쪽에서 왼쪽으로 넘기는 공책입니다.
- 첫 장의 캐릭터를 마우스로 밀면 밀렸다가 천천히 돌아오고, 누르면 소개가 나옵니다.
- 작품과 글은 모두 예시입니다.
- 내용이 많아졌을 때의 모습: https://smash-univ.app/suzhak-note/many/all/ (`src/demo`에만 있는 예시입니다)

`src/note`에 공책이 들어 있습니다. `ink.js`는 떨리는 먹선, `curl.js`는 말려 넘어가는 종이, `hero.js`는 첫 장, `book.js`는 넘기는 방법을 맡습니다.

```bash
npm ci && npm run dev
```
