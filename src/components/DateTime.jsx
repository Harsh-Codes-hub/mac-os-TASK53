import { useEffect, useState } from "react"

const DateTime = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval)
    }
  })

  const formattedDateTime = currentTime.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).replaceAll(",", "")

  return (
    <div>
      {formattedDateTime}
    </div>
  )
}

export default DateTime
