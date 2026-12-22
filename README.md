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

`_posts/폴더/YYYY-MM-DD-제목.md` 파일을 만들고 맨 위에 다음을 적습니다.

```yaml
---
title: "글 제목"
categories: [칼럼]
tags: [태그]
math: true # 수식이 있을 때만
---
```

새 글의 주소는 `/posts/제목/`입니다. 이전 블로그에서 옮긴 글은 `permalink`로 예전 주소를 유지합니다. 이 값을 바꾸면 기존 링크와 댓글 연결이 끊어집니다.

커밋 메시지에 `[skip-lastmod]`를 넣으면 그 커밋은 글의 "수정일"에 반영되지 않습니다.

## 카테고리

글 맨 위의 `categories`에 적으면 카테고리가 자동으로 생깁니다. 첫 번째 값은 `기술` 또는 `칼럼`으로 시작했고, 필요하면 `[기술, 웹]`처럼 하위 카테고리를 하나 더 붙입니다.

## 내 컴퓨터에서 보기

Ruby와 Git이 필요합니다.

```shell
bundle install
bundle exec jekyll serve
```

<http://127.0.0.1:4000>에서 볼 수 있습니다. 배포 전 검사는 `bash tools/test.sh`로 합니다. 검사할 때 `US-ASCII` 오류가 보이면 링크가 실제로는 검사되지 않은 것이니 `LANG=C.UTF-8 bash tools/test.sh`로 다시 실행하세요.

## 배포

`.github/workflows/pages-deploy.yml`에 자동 배포 설정이 들어 있습니다. GitHub 저장소의 Settings → Pages에서 Source를 **GitHub Actions**로 고르면, 이후 `master` 브랜치에 푸시할 때마다 배포됩니다. GitHub 무료 요금제에서는 저장소가 공개여야 합니다.
