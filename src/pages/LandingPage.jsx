import {Navbar} from '../components/navigation/Navbar.jsx';

export default function LandingPage() {
  return(
    <>
      <Navbar brandName="Opus" />
      <Navbar middleLinks={['About', 'Courses', 'Search', 'Cart']}  brandName="Opus"/>
    </>
  )
}