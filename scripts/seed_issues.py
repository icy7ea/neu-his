"""Codex 辅助生成。按工单号幂等创建任务，不会覆盖已认领、修改或关闭的工单。"""
import argparse
import json
import re
import subprocess
from pathlib import Path

COLORS = {"P0": "A61B39", "P1": "DB8C08", "P2": "747D8C", "hold": "932A4C",
          **{f"D{i}": "12746F" for i in range(1, 6)}}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("repo")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    if not re.fullmatch(r"[\w-]+/[\w.-]+", args.repo):
        parser.error("expected OWNER/REPO")
    root = "repos/" + args.repo

    def gh(route, post=None):
        command = ["gh", "api", "--hostname", "github.com", root + route]
        if post is None:
            command.extend(["--paginate", "--slurp"])
        else:
            command += ["--method", "POST", "--input", "-"]
        raw = subprocess.check_output(command, text=True, input=json.dumps(post) if post else None)
        value = json.loads(raw)
        return [row for page in value for row in page] if post is None else value

    labels = {row["name"] for row in gh("/labels?per_page=100")}
    existing = {row["title"].split("]")[0] for row in gh("/issues?state=all&per_page=100")
                if "pull_request" not in row}
    for name, color in COLORS.items():
        if name not in labels and args.apply:
            gh("/labels", {"name": name, "color": color})
    for item in json.loads(Path("docs/issues.json").read_text()):
        if item["title"].split("]")[0] in existing:
            continue
        print(item["title"], flush=True)
        if args.apply:
            gh("/issues", {"title": item["title"], "body": item["body"],
                           "labels": [item["priority"], item["owner"]]})


if __name__ == "__main__":
    main()
