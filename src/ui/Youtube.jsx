import { motion } from "framer-motion";


export default function YouTubeVideo(props) {
  const {
    url,
    aspectRatio = '16:9', // default ratio
    allowFullScreen = true,
    
  } = props;


  // حساب النسبة من الشكل "16:9" ← paddingBottom
  const [w, h] = aspectRatio.split(':').map(Number);

  return (
    
     <iframe  class="aspect-video  w-full h-full"
      src="https://www.youtube.com/embed/X5JlhUfYdG0?si=lNfhxtNgvEyf2vqp" 
      title="YouTube video player" 
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      referrerpolicy="strict-origin-when-cross-origin" 
      allowfullscreen
      >
      </iframe>
    
  );
}
