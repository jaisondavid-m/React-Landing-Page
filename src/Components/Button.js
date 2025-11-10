
function Button({onClick}) {

  return (
    <div>
      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:text-blue-900 hover:bg-white hover:border-blue-950 hover:scale-105 hover:shadow-lg hover:shadow-gray-900" onClick={onClick}>Load Next Section</button>
    </div>
  )
}

export default Button
