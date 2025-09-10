import styles from "./page.module.css";
import TiptapEditor from "@/components/ui/Tiptap";


export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
      <h1 className={styles.title}>Tiptap Example</h1>
      <p className={styles.description}>Use tiptap in Next.js 14</p>
      </div>
      <TiptapEditor />
    </div>
  );
}
