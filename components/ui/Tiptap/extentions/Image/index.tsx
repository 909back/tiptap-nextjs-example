"use client";
import styles from "./index.module.css";
import { useState } from "react";
import { NodeViewWrapper, type NodeViewWrapperProps } from "@tiptap/react";
import IconClose from "@/components/icons/ic-close";
import IconResize from "@/components/icons/ic-resize";

type Position = Record<"x" | "y", number>;
interface ResizeState {
  active: boolean;
  width: number;
  height: number;
}

export default function Image(props: NodeViewWrapperProps) {
  const originWidth = props.node.attrs.width;
  const ratio = originWidth / props.node.attrs.height;

  const containerW = props.view.dom.clientWidth - 32
  const width = Math.min(originWidth, containerW);
  const height = width / ratio
  const [resize, setResize] = useState<ResizeState>({
    active: false,
    width,
    height
  });

  const handleResize = (e: React.MouseEvent) => {
    const startX = e.clientX;
    const startWidth = resize.width;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - startX;
      const newWidth = Math.max(100, startWidth + deltaX); // 최소 100px
      const newHeight = newWidth / ratio; // 비율에 맞춰 높이 계산

      setResize({
        active: true,
        width: newWidth,
        height: newHeight
      })
    };

    const handleMouseUp = () => {
      // 너비와 높이 모두 업데이트
      props.updateAttributes({
        active: false,
        width: resize.width,
        height: resize.height,
      });

      document.body.style.removeProperty('cursor')
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    setResize(prev => ({...prev, active: true}));
    document.body.style.setProperty('cursor', 'grabbing')
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const ratioW = resize.width / containerW
  console.log(ratioW * 100)
  return (
    <NodeViewWrapper>
      <div
        style={{ width: `${ratioW * 100}%`, aspectRatio: ratio }}
        className={styles.wrapper}
      >
        <button className={styles.deleteBtn} onClick={() => props.deleteNode()}>
          <IconClose />
        </button>
        {/** biome-ignore lint/performance/noImgElement: 이미지 사용허용 */}
        <img className={styles.image} src={props.node.attrs.src ?? ""} alt="" />
        <button className={styles.resizeBtn} onMouseDown={handleResize}>
          <IconResize/>
        </button>
      </div>
    </NodeViewWrapper>
  );
}
