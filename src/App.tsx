import { Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from './components/Header'

function Home() {

  const [movies, setMovies] = useState<any[]>([]);
  const API_KEY = "1b8f948eca58b0fede65ee9263f74f54";

  useEffect(() => {
    fetch(``)
  })

  return (
    <div className="bg-black h-screen p-10 text-white font-bold">
      <h1 className="text-3xl mb-4">홈 화면</h1>
      <Link to="/login" className="text-blue-400 underline text-xl">
        로그인 페이지로 가기
      </Link>

      {/* 영화 포스터 영역 */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-60 bg-gray-800 rounded-lg hover:scale-105 trasition-transform duration-300">
            <p className="text-white p-4">영화{i}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Login() {
  return (
    <div className="bg-blue-500 h-screen p-10 text-white font-bold">
      <h1 className="text-3xl mb-4">로그인 화면</h1>
      <Link to="/" className="text-blue-400 underline text-xl">
        홈으로 돌아가기
      </Link>
    </div>
  )
}

function App() {

  return (
    <>
    <div className="bg-black min-h-screen">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
     </div>
    </>
  )
}

export default App
