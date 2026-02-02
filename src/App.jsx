import Header from './components/header/Header'
import Banner from './components/banner/Banner'
import Practice from './components/parctice/Practice'
import Gym from './components/gym/Gym'
import Membership from './components/membership/Membership'

const App = () => {
  return (
    <div>
      <Header />
      <Banner />
      <Practice />
      <Gym />
      <Membership />
        {/* <Routes> */}
          {/* <Route path="/" element={<Home />} /> */}
          {/* <Route path="/gym" element={<Gym />} />
          <Route path="/banner" element={<Banner />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/membership" element={<Membership />} />
        </Routes>      */}
    </div>
  )
}

export default App
