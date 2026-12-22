# frozen_string_literal: true

# _posts 의 폴더 위치로 카테고리를 정하고, 사이드바와 홈 화면이 쓰는 폴더 트리를 만듭니다.
module Folders
  class Generator < Jekyll::Generator
    priority :highest

    def generate(site)
      @nodes = {}
      tree = build(site.data["folders"] || [], [])

      site.posts.docs.each do |post|
        keys = post.relative_path.delete_prefix("_posts/").split("/")[0..-2]
        next if keys.empty?

        trail = keys.each_index.map { |i| node(tree, keys[0..i]) }
        post.data["folder"] = trail.last["id"]
        post.data["categories"] = trail.map { |n| n["name"] }
        trail.each { |n| n["count"] += 1 } unless post.data["hidden"]
      end

      site.data["folder_tree"] = tree
    end

    private

    def build(items, parents)
      items.map do |item|
        keys = parents + [item["path"].to_s]
        entry = add(keys, item["name"], item["desc"], item["order"])
        entry["children"] = build(item["children"] || [], keys)
        entry
      end
    end

    def add(keys, name, desc, order)
      @nodes[keys] = {
        "id" => keys.map { |k| Jekyll::Utils.slugify(k) }.join("-"),
        "name" => (name || keys.last).to_s, "desc" => desc.to_s, "order" => order.to_s,
        "count" => 0, "children" => []
      }
    end

    # folders.yml 에 없는 폴더는 폴더 이름으로 추가합니다.
    def node(tree, keys)
      @nodes[keys] || add(keys, nil, nil, nil).tap do |entry|
        (keys.size == 1 ? tree : @nodes[keys[0..-2]]["children"]) << entry
      end
    end
  end
end
