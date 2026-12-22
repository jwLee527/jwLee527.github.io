#!/usr/bin/env ruby
#
# Check for changed posts
# 커밋 메시지에 [skip-lastmod]가 있으면 글의 "수정일"에 반영하지 않습니다.
# 글을 다른 폴더로 옮겨도 이전 기록을 이어서 봅니다(--follow).

require "open3"

Jekyll::Hooks.register :posts, :post_init do |post|

  log, = Open3.capture2("git", "log", "--follow", "--pretty=%ad%x09%s", "--date=iso", "--", post.path)
  dates = log.force_encoding("UTF-8").lines.reject { |l| l.include?("[skip-lastmod]") }.map { |l| l.split("\t").first }

  post.data['last_modified_at'] = dates.first if dates.size > 1

end
