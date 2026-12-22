import MacWindow from "./MacWindow"
import "./spotify.scss"


const SpotifyWindow = () => {
  return (
    <MacWindow title={"Spotify"} height="60vh" >
      <div className="spotify-window">
        <embed data-testid="embed-iframe" src="https://open.spotify.com/embed/playlist/3FBlEiTz0knLgar31PXHDc?utm_source=generator&theme=0&si=14e41d4b8fc2414e" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></embed>
      </div>
    </MacWindow>
  )
}

export default SpotifyWindow
