import carouselImage1 from "../assets/photo-1550258987-190a2d41a8ba.webp";
import carouselImage2 from "../assets/photo-1559181567-c3190ca9959b.webp";
import carouselImage3 from "../assets/photo-1559703248-dcaaec9fab78.webp";
import carouselImage4 from "../assets/photo-1494253109108-2e30c049369b.webp";
import carouselImage5 from "../assets/photo-1565098772267-60af42b81ef2.webp";
import carouselImage6 from "../assets/photo-1572635148818-ef6fd45eb394.webp";
import carouselImage7 from "../assets/photo-1601004890684-d8cbf643f5f2.webp";

const carouselImages = [
  carouselImage1,
  carouselImage2,
  carouselImage3,
  carouselImage4,
  carouselImage5,
  carouselImage6,
  carouselImage7,
];

function Hero() {
  return (
    <>
      <div>We're changing the way people shop</div>
      <div>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea optio
        repellat recusandae nobis illum error qui eum animi enim, veritatis
        voluptas cupiditate aliquam repudiandae autem nisi rem facilis quod
        aliquid.
      </div>
      <div className="flex gap-4 overflow-x-auto scrollbar-none">
        {carouselImages.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Carousel ${index + 1}`}
            className="w-64 shrink-0 rounded-xl object-cover"
          />
        ))}
      </div>
    </>
  );
}

export default Hero;
