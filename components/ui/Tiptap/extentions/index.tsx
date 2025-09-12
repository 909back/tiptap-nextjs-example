import { Node, ReactNodeViewRenderer, mergeAttributes } from "@tiptap/react"
import Image from "./Image"

const ImageUploadExtentions = Node.create({
  name: 'image-uploader',
  group: 'block',
  atom: true,
  addAttributes() {
    return {
      src: {
        default: ''
      },
      width:{
        default: 0
      },
      height: {
        default: 0
      }
    }
  },
  parseHTML() {
    return [{
      tag: 'react-image'
    }]
  },
  renderHTML({HTMLAttributes}){
    return ['react-image', mergeAttributes(HTMLAttributes)]
  },
  addNodeView(){
    return ReactNodeViewRenderer(Image)
  }
})

export { ImageUploadExtentions }