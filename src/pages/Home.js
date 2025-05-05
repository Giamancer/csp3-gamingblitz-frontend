import Banner from '../components/Banner';
import Highlights from '../components/Highlights';
import FeaturedProducts from '../components/FeaturedProducts';

export default function Home() {

	const data = {
		title: "Welcome to GamingBlitz",
		content: "Quality products delivered fast and hassle-free",
		destination: "/products",
		buttonLabel: "Shop now!"
	}

	return (
		<>
			<Banner data={data} />
			<Highlights />
			<FeaturedProducts />
		</>
	)
}
