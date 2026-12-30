import { defineHastPlugin } from "satteri";

export const hastPostTable = defineHastPlugin({
	name: "post-table",
	element: {
		filter: ["table"],
		visit(node, ctx) {
			if (!ctx.fileURL?.pathname.includes("/src/content/posts/")) return;
			ctx.wrapNode(node, {
				type: "element",
				tagName: "div",
				properties: { className: ["post-table"], tabIndex: 0 },
				children: [],
			});
		},
	},
});
