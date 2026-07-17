import { Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from './components/Header'

function Home() {

  const [movies, setMovies] = useState<any[]>([]);
  const [page, setPage] = useState(1); // 페이지 번호 상태 추가.
  const API_KEY = "1b8f948eca58b0fede65ee9263f74f54";
  const [selectedMovie, setSelectedMovie] = useState<any>(null); // 클릭된 영화 저장

  // 영화 API가져오기
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=ja-JP&page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setMovies((prev) => {
          // 기존 ID들을 저장
          const existingIds = prev.map((m) => m.id);
          
          // 새로 받은 결과(data.results) 중, 기존 ID에 없는 것만 골라냄
          const filteredNewMovies = data.results.filter(
            (m: any) => !existingIds.includes(m.id)
          );
          
          // 기존 데이터 + 새로 필터링된 데이터 합치기
          return [...prev, ...filteredNewMovies];
        });
      });
  }, [page]);

  return (
    <div className="bg-black min-h-screen p-10 text-white">
      <h1 className="text-3xl font-bold mb-8">人気急上昇中の映画</h1>

      {/* 영화 포스터 영역 */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <div 
            key={`${movie.id}-${page}`} 
            className="group cursor-pointer w-full"
            onClick={() => setSelectedMovie(movie)} // 클릭 시 모달 창 열림.
          >
            <img 
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="rounded-lg w-full object-cover aspect-[2/3]"
            />
            <p className="mt-2 text-sm text-gray-300 group-hover:text-white line-clamp-1">
              {movie.title}
            </p>
          </div>
        ))}
      </div>

      {/* 모달 영역 (map 밖에서 처리!) */}
      {selectedMovie && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedMovie(null)} // 배경 클릭 시 닫힘
        >
        </div>
      )}
      <button
        onClick={() => setPage(prev => prev + 1)}
        className="mt-10 w-full p-4 bg-gray-800 rounded-lg hover:bg-gray-700"
      >
        もっと見る(現在のページ: {page})
      </button>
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
