export default function Header() {
  return (
    <div className="flex justify-between items-center p-6 bg-gradient-to-b from black to-transperant">
      <h1 className="text-red-600 text-3xl font-bold">LEEFLIX</h1>
      <ul className="flex gap-4 text-white">
        <li>ホーム</li>
        <li>シリーズ</li>
        <li>映画</li>
      </ul>
    </div>  
  )
}
