import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BirdDetail from './components/BirdDetail';

const App = () => {
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route index element={<HomePage />} />
					<Route path="bird/:id" element={<BirdDetailWrapper />} />
				</Route>
			</Routes>
		</Router>
	);
};

const BirdDetailWrapper = () => {
	const { id } = useParams<{ id: string }>();
	return <BirdDetail birdId={id || ''} />;
};

export default App;
