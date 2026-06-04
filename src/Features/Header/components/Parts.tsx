import {useState} from "react";

interface Props {
    id: number;
    currentId: number;
    Header: string;
    setCurrentId: (currentId: number) => void;
}

function Turning({ id, Header, currentId, setCurrentId }: Props) {
    const isActive = currentId === id;
    return (
        <button
            onClick={() => setCurrentId(id)}
            className={`
        relative min-w-7 px-4 h-9 text-[14px] font-medium transition-colors duration-200
        ${isActive
                ? 'text-white font-medium after:scale-x-100'
                : 'text-gray-400 hover:bg-[#2b2b2b] hover:text-white after:scale-x-0'
            }
        after:content-[''] after:absolute after:bottom-0 after:left-0
        after:w-full after:h-0.5 after:bg-[#1C92E0]
        after:transition-transform after:duration-200
      `}
        >
            {Header}
        </button>
    );
}


export default function Parts() {
    const [currentId, setCurrentId] = useState(1);
    return <div className=" gap-10">
        <Turning id={1} Header={"Asosiy"} currentId={currentId} setCurrentId={setCurrentId}/>
        <Turning id={2} Header={"Yangiliklar"} currentId={currentId} setCurrentId={setCurrentId}/>
        <Turning id={3} Header={"Kurslar"} currentId={currentId} setCurrentId={setCurrentId}/>
        <Turning id={4} Header={"Kutubxona"} currentId={currentId} setCurrentId={setCurrentId}/>
        <Turning id={5} Header={"Bog'lanish"} currentId={currentId} setCurrentId={setCurrentId}/>

    </div>;
}