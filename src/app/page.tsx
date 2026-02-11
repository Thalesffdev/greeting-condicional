const Page = () => {

  const fullTIme = new Intl.DateTimeFormat('pt-BR', {
    timeStyle: 'short',
    hour12: false
  }).format();

  const hour = new Date().getHours();

  let bgArea = '';

  if (hour >= 0 && hour < 12) {
    bgArea = 'bg-gradient-to-r from-cyan-500 to-blue-500'
  } else if (hour >= 12 && hour < 18) {
    bgArea = 'bg-gradient-to-r from-yellow-500 to-orange-500'
  } else {
    bgArea = 'bg-gradient-to-r from-blue-800 to-indigo-900'
  }

  return(
    <div className={`h-screen w-screen flex flex-col items-center justify-center text-white
    ${bgArea}`}>
      <div className="text-9xl">{fullTIme}</div>
      <div className="mt-2 text-5xl font-bold">
        {hour >= 0 && hour < 12 && "Bom dia!🥱"}
        {hour >= 12 && hour < 18 && "Boa tarde!😁"}
        {hour >= 18 && hour <= 23 && "Boa noite!😴"}
      </div>
    </div>
  )
}

export default Page