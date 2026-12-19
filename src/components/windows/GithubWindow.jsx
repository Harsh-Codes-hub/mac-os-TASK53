import MacWindow from './MacWindow'
import { githubData } from '../../data/githubData'
import "./githubWindow.scss"

const Card = ({image, name, description, stack, repo, demo}) =>  {
  return (
    <article>
      <figure>
        <img src={image} alt={name} />
      </figure>
    </article>
  )
}

const GithubWindow = () => {
  return (
    <div>
      <MacWindow title={"Github"}>
        <Card {...githubData[0]}/>
      </MacWindow>
    </div>
  )
}

export default GithubWindow
