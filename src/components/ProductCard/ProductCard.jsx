import Image from 'next/image';
import styles from './ProductCard.module.css';


export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      
      <Image 
  src="/images/iphone15.jpg"
  className={styles.image}
   
  alt="Logo" 
  priority 
  width={100} 
  height={100} 
/>


      <h2>{product.title}</h2>
      <p>{product.price}</p>
      <small>{product.description}</small>
    </div>
  );
}