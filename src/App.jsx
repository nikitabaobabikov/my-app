import './App.css'

const TempComp = () => {
  useEffect(() => {
    console.log('component mounted!')

    return() => console.log('component UNmounted!')
  }, [])
  return 'temp'
}

type ShowTextProps = {
  text: string;
}

const ShowText: React.FC<ShowTextProps> = (props) => {
  return <b>{props.text}</b>
}

export const App: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const OnHello = () => {
    setIsVisible((prevstate) => !prevstate)
    }

    useEffect(() => {
      console.log('isVisible changed: new value ${isVisible}!')
      return () => console.log('component UNmounted!')
    }, [isVisible])

    const handleClick = () => {
      const random = Math.random() * 100;

      return <>
        <b>{text}</b>
        <button onClick={handleClick}>Сгенерить число</button>
  }
  
  return (
    <>
    <h1>app</h1>
    <ShowText
      text={String(isVisible)}
    />
    <button onClick = {OnHello}>hello</button>

    {
      isVisible ? <TempComp /> : null
    }
    </>
  )
}