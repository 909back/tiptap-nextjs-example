"use client";
import {
  useEditor,
  EditorContent,
  type Editor,
  useEditorState,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import ImageExtention from "@tiptap/extension-image";
import "./index.css";

import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu";
import { Toggle } from "@/components/ui/toggle";

import IconBold from "@/components/icons/ic-bold";
import IconItalic from "@/components/icons/ic-italic";
import IconReset from "@/components/icons/ic-reset";
import IconHeading from "../../icons/ic-heading";
import IconUnderline from "../../icons/ic-underline";
import IconStrikeThrough from "../../icons/ic-strikeThrough";
import IconBulletList from "../../icons/ic-bulletList";
import IconCode from "@/components/icons/ic-code";
import IconQuote from "../../icons/ic-quote";
import IconDivider from "../../icons/ic-divider";
import IconImage from "../../icons/ic-image";
import { ImageUploadExtentions } from "./extentions";
import { useRef, type ChangeEvent } from "react";

type MenuButton = {
  key: string;
  icon: React.FunctionComponent<any>;
  onClick?: () => void;
  isActive?: boolean;
  disabled?: boolean;
  items?: never;
};

type MenuGroup = {
  key: string;
  icon: React.FunctionComponent<any>;
  onClick?: () => void;
  isActive?: boolean;
  disabled?: boolean;
  items: (Omit<MenuButton, "icon"> & { name: string })[];
};

type Menu = MenuButton | MenuGroup;

const extensions = [
  ImageUploadExtentions,
  TextStyleKit,
  ImageExtention,
  StarterKit.configure({
    heading: {
      levels: [1, 2, 3],
    },
  }),
];

interface EditorMenuBarProps {
  editor: Editor;
}
const EditorMenuBar = ({ editor }: EditorMenuBarProps) => {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive("bold") ?? false,
        canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
        isItalic: ctx.editor.isActive("italic") ?? false,
        canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
        isUnderline: ctx.editor.isActive("underline") ?? false,
        canUnderline: ctx.editor.can().chain().toggleUnderline() ?? false,
        isStrike: ctx.editor.isActive("strike") ?? false,
        canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
        isCode: ctx.editor.isActive("code") ?? false,
        canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
        canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
        isParagraph: ctx.editor.isActive("paragraph") ?? false,
        isHeading1: ctx.editor.isActive("heading", { level: 1 }) ?? false,
        isHeading2: ctx.editor.isActive("heading", { level: 2 }) ?? false,
        isHeading3: ctx.editor.isActive("heading", { level: 3 }) ?? false,
        isHeading4: ctx.editor.isActive("heading", { level: 4 }) ?? false,
        isHeading5: ctx.editor.isActive("heading", { level: 5 }) ?? false,
        isHeading6: ctx.editor.isActive("heading", { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive("bulletList") ?? false,
        isOrderedList: ctx.editor.isActive("orderedList") ?? false,
        isCodeBlock: ctx.editor.isActive("codeBlock") ?? false,
        isBlockquote: ctx.editor.isActive("blockquote") ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
      };
    },
  });
  const inputRef = useRef<HTMLInputElement>(null)
  if (!editor) return null;

  const addImage = () => {
    const inputEl = inputRef.current
    if(!inputEl) return

    inputEl.showPicker()
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0]
    if(!file) return
  
    const src = URL.createObjectURL(file)
    const img = new Image()
    
    img.onload = function(ev){
      editor.commands.insertContent(`<react-image src="${src}" width="${img.width}" height="${img.height}"/>`)
    }
    img.src = src



    e.currentTarget.value = ''
  }

  const menus: Menu[] = [
    {
      key: "undo",
      icon: IconReset,
      onClick: () => editor.chain().focus().undo().run(),
      isActive: editorState.isItalic,
      disabled: !editorState.canUndo,
    },
    {
      key: "redo",
      icon: () => <IconReset className="rotate-y-180" />,
      onClick: () => editor.chain().focus().redo().run(),
      isActive: editorState.isItalic,
      disabled: !editorState.canRedo,
    },
    {
      key: "bold",
      icon: IconBold,
      onClick: () => editor.chain().focus().toggleBold().run(),
      isActive: editorState.isBold,
      disabled: !editorState.canBold,
    },
    {
      key: "italic",
      icon: IconItalic,
      onClick: () => editor.chain().focus().toggleItalic().run(),
      isActive: editorState.isItalic,
      disabled: !editorState.canItalic,
    },
    {
      key: "underline",
      icon: IconUnderline,
      onClick: () => editor.chain().focus().toggleUnderline().run(),
      isActive: editorState.isUnderline,
      disabled: !editorState.canUnderline,
    },
    {
      key: "strike-through",
      icon: IconStrikeThrough,
      onClick: () => editor.chain().focus().toggleStrike().run(),
      isActive: editorState.isStrike,
      disabled: !editorState.canStrike,
    },
    {
      key: "heading",
      icon: IconHeading,
      items: [
        {
          key: "heading1",
          name: "Heading1",
          isActive: editorState.isHeading1,
          onClick: () =>
            editor.chain().focus().toggleHeading({ level: 1 }).run(),
        },
        {
          key: "heading2",
          name: "Heading2",
          isActive: editorState.isHeading2,
          onClick: () =>
            editor.chain().focus().toggleHeading({ level: 2 }).run(),
        },
        {
          key: "heading3",
          name: "Heading3",
          isActive: editorState.isHeading3,
          onClick: () =>
            editor.chain().focus().toggleHeading({ level: 3 }).run(),
        },
      ],
    },
    {
      key: "bullet-list",
      icon: IconBulletList,
      onClick: () => editor.chain().focus().toggleBulletList().run(),
      isActive: editorState.isBulletList,
    },
    {
      key: "code",
      icon: IconCode,
      onClick: () => editor.chain().focus().toggleCode().run(),
      isActive: editorState.isCode,
    },
    {
      key: "blockquote",
      icon: IconQuote,
      onClick: () => editor.chain().focus().toggleBlockquote().run(),
      isActive: editorState.isBlockquote,
    },
    {
      key: "divider",
      icon: IconDivider,
      onClick: () => editor.chain().focus().setHorizontalRule().run(),
    },
    {
      key: "image",
      icon: IconImage,
      isActive: false,
      onClick: addImage
    },
  ];

  return (
    <div className="border-b-1 py-2 px-4 flex items-center">
      {menus.map(({ icon: Icon, ...menu }) =>
        menu?.items?.length ? (
          <DropdownMenu key={menu.key}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                key={menu.key}
                disabled={menu.disabled}
              >
                <Icon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48" align="start">
              {menu.items.map((menuItem) => (
                <DropdownMenuCheckboxItem
                  key={menuItem.key}
                  checked={menuItem.isActive}
                  onCheckedChange={menuItem.onClick}
                  disabled={menuItem.disabled}
                >
                  {menuItem.name}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Toggle
            size='sm'
            key={menu.key}
            onPressedChange={menu.onClick}
            disabled={menu.disabled}
            pressed={menu.isActive}
          >
            <Icon />
          </Toggle>
        ),
      )}
      <input type='file' accept="image/*" ref={inputRef} style={{display: 'none'}} onChange={handleImageUpload}/>
    </div>
  );
};

const TiptapEditor = () => {
  const editor = useEditor({
    extensions,
    content: `
      <h1>Welcome to your fresh Tiptap Code Sandbox</h1>
      <p>You can create a demo for your issue inside of this sandbox and share it with us.</p>
    `,
    immediatelyRender: false,
    onUpdate({editor}) {
      console.log(editor.getHTML())
    }
  });

  if (!editor) return null;
  return (
    <div className="border rounded-sm has-[.ProseMirror-focused]:border-blue-500 overflow-auto">
      <EditorMenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapEditor;
