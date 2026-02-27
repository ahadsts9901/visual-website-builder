import { useEffect } from "react";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { savePage } from "../services/api";

export default function Editor() {
  useEffect(() => {
    const editor = grapesjs.init({
      container: "#editor",
      height: "100%",
      storageManager: false,
      blockManager: {
        appendTo: "#blocks",
      },
      styleManager: {
        sectors: [
          {
            name: "Layout",
            open: true,
            buildProps: [
              "display",
              "justify-content",
              "align-items",
              "row-gap",
              "column-gap",
              "position",
              "top",
              "left",
              "right",
              "bottom",
              "width",
              "height",
              "margin",
              "padding",
            ],
          },
          {
            name: "Typography",
            open: true,
            buildProps: [
              "font-family",
              "font-size",
              "font-weight",
              "color",
              "line-height",
              "text-align",
            ],
          },
          {
            name: "Decorations",
            open: true,
            buildProps: [
              "background-color",
              "border",
              "border-radius",
              "box-shadow",
            ],
          },
        ],
      },
      canvas: {
        styles: [
          "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
        ],
      },
    });

    const bm = editor.BlockManager;

    bm.add("container-div", {
      label: "Div",
      category: "Layout",
      content: {
        type: "container-div",
      },
    });

    editor.DomComponents.addType("container-div", {
      model: {
        defaults: {
          tagName: "div",
          droppable: true,     // 🔑 children allow
          stylable: true,
          resizable: true,
          attributes: { class: "container-div" },
          style: {
            minHeight: "80px",
            padding: "16px",
            border: "1px dashed #999",
          },
          components: [],      // 👈 empty, ready for children
        },
      },
    });

    bm.add("container-section", {
      label: "Section",
      category: "Layout",
      content: {
        type: "container-section",
      },
    });

    editor.DomComponents.addType("container-section", {
      model: {
        defaults: {
          tagName: "section",
          droppable: true,
          stylable: true,
          resizable: true,
          style: {
            minHeight: "120px",
            padding: "24px",
            border: "2px dashed #4f46e5",
          },
          components: [],
        },
      },
    });

    // Text
    bm.add("h1", { label: "H1", content: "<h1>Heading 1</h1>" });
    bm.add("h2", { label: "H2", content: "<h2>Heading 2</h2>" });
    bm.add("h3", { label: "H3", content: "<h3>Heading 3</h3>" });
    bm.add("p", { label: "Paragraph", content: "<p>Paragraph text</p>" });
    bm.add("span", { label: "Span", content: "<span>Span text</span>" });

    // Media
    bm.add("img", {
      label: "Image",
      content: `<img src="https://via.placeholder.com/150" />`,
    });

    // Links & Buttons
    bm.add("a", {
      label: "Link",
      content: `<a href="#">Link</a>`,
    });

    bm.add("button", {
      label: "Button",
      content: "<button>Click Me</button>",
    });

    // Lists
    bm.add("ul", {
      label: "UL",
      content: `<ul><li>Item 1</li><li>Item 2</li></ul>`,
    });

    bm.add("ol", {
      label: "OL",
      content: `<ol><li>Item 1</li><li>Item 2</li></ol>`,
    });

    // Forms
    bm.add("input", {
      label: "Input",
      content: `<input placeholder="Enter text" />`,
    });

    bm.add("textarea", {
      label: "Textarea",
      content: `<textarea placeholder="Message"></textarea>`,
    });

    editor.DomComponents.getWrapper().set({
      droppable: true,
    });

    // Save
    // document.getElementById("saveBtn").onclick = async () => {
    //   const data = editor.getProjectData();
    //   await savePage({ name: "Home", content: data });
    //   alert("Saved to DB ✅");
    // };
  }, []);

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <div
        id="blocks"
        style={{ width: "260px", borderRight: "1px solid #ccc", padding: "10px" }}
      >
        {/* <button id="saveBtn">Save</button> */}
      </div>
      <div id="editor" style={{ flex: 1 }}></div>
    </div>
  );
}
