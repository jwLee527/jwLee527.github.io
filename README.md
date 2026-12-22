# 개인 블로그

[chirpy-starter](https://github.com/cotes2020/chirpy-starter)로 만든 Jekyll 블로그입니다. 테마는 Chirpy 7.6을 씁니다.

## 자주 바꾸는 값

| 항목 | 파일 |
| :-- | :-- |
| 블로그 이름, 한 줄 소개, 설명 | `_config.yml`의 `title`, `tagline`, `description` |
| 글쓴이 이름, 이메일 | `_config.yml`의 `social` |
| 프로필 사진 | `_config.yml`의 `avatar` (비어 있음) |
| 소개 페이지 | `_tabs/about.md` |
| 댓글(Disqus), 방문 분석(Google Analytics) | `_config.yml`의 `comments`, `analytics` |
| 애드센스 | `_includes/metadata-hook.html`, `ads.txt` |

`googledc8dd30257bc38d3.html`, `naver9ec0490bcf7a7ed5506df51d4742bc57.html`, `BingSiteAuth.xml`은 검색 사이트 인증 파일이니 지우지 마세요.

## 글 쓰기

글 파일을 넣은 폴더가 그대로 카테고리가 되고, 사이드바와 홈 화면에 자동으로 나타납니다.

```text
_posts/
├ tech/
│ ├ paper/            논문 정리
│ ├ lecture/cs329z/   강의 정리 (강의마다 폴더 하나)
│ └ study/            os, dl, ml, language
└ column/blog/        칼럼
```

`_posts/tech/paper/YYYY-MM-DD-title.md`처럼 파일을 만들고 맨 위에 다음을 적습니다. `categories`는 적지 않습니다.

```yaml
---
title: "글 제목"
description: "홈과 검색 결과에 보이는 한 줄 요약"
tags: [주제]
math: true # 수식이 있을 때만
lecture: 1 # 강의 글에만. 이 번호 순서로 보입니다
---
```

폴더 이름, 설명, 순서는 `_data/folders.yml`에서 바꿉니다. 같은 태그가 글 두 개 이상에 붙으면 홈의 주제 버튼으로 나타납니다. 이어서 읽을 글은 `_data/series.yml`에 적습니다.

새 글의 주소는 `/posts/제목/`입니다. 이전 블로그에서 옮긴 글은 `permalink`로 예전 주소를 유지합니다. 이 값을 바꾸면 기존 링크와 댓글 연결이 끊어집니다.

커밋 메시지에 `[skip-lastmod]`를 넣으면 그 커밋은 글의 "수정일"에 반영되지 않습니다.

## 내 컴퓨터에서 보기

Ruby와 Git이 필요합니다.

```shell
bundle install
bundle exec jekyll serve
```

<http://127.0.0.1:4000>에서 볼 수 있습니다. 배포 전 검사는 `bash tools/test.sh`로 합니다. 검사할 때 `US-ASCII` 오류가 보이면 링크가 실제로는 검사되지 않은 것이니 `LANG=C.UTF-8 bash tools/test.sh`로 다시 실행하세요.

## 배포

`.github/workflows/pages-deploy.yml`에 자동 배포 설정이 들어 있습니다. GitHub 저장소의 Settings → Pages에서 Source를 **GitHub Actions**로 고르면, 이후 `main` 브랜치에 푸시할 때마다 배포됩니다. GitHub 무료 요금제에서는 저장소가 공개여야 합니다.
