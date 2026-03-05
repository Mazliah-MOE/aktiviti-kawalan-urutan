import React, { useState } from "react";
import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CheckCircle, RotateCcw } from "lucide-react";

const BLOCKS = [
  { id: "mula", text: "MULA" },
  { id: "input", text: "INPUT masa mula, masa tamat, upah sejam, PERKESO" },
  { id: "jam", text: "KIRA jumlah jam kerja" },
  { id: "kasar", text: "KIRA pendapatan kasar" },
  { id: "bersih", text: "KIRA pendapatan bersih" },
  { id: "papar", text: "PAPAR pendapatan kasar & bersih" },
  { id: "tamat", text: "TAMAT" }
];

const ANSWER = [
  "mula",
  "input",
  "jam",
  "kasar",
  "bersih",
  "papar",
  "tamat"
];

function Draggable({ block }) {

  const {attributes, listeners, setNodeRef, transform} =
    useDraggable({ id:block.id });

  const style = {
    transform: CSS.Translate.toString(transform)
  };

  return(
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="bg-white border rounded-lg p-3 shadow cursor-grab hover:bg-indigo-50"
    >
      {block.text}
    </div>
  )
}

function Slot({ id, block }){

  const {setNodeRef} = useDroppable({id})

  return(
    <div
      ref={setNodeRef}
      className="min-h-[60px] border-2 border-dashed rounded-lg flex items-center justify-center p-3 bg-slate-50"
    >
      {block ? block.text : "Drop blok di sini"}
    </div>
  )
}

export default function App(){

  const [slots,setSlots] = useState({})
  const [score,setScore] = useState(null)

  function dragEnd(event){

    const {active,over} = event
    if(!over) return

    const block = BLOCKS.find(b=>b.id===active.id)

    setSlots({
      ...slots,
      [over.id]:block
    })
  }

  function check(){

    let betul = 0

    ANSWER.forEach((id,index)=>{
      if(slots[index]?.id===id){
        betul++
      }
    })

    setScore(betul)
  }

  function reset(){
    setSlots({})
    setScore(null)
  }

  const used = Object.values(slots).map(b=>b.id)

  return(

    <DndContext onDragEnd={dragEnd}>

      <div className="min-h-screen p-6 grid md:grid-cols-3 gap-6">

        {/* Bank blok */}

        <div className="bg-white p-4 rounded-xl shadow">

          <h2 className="font-bold mb-4">
          Bank Pilihan
          </h2>

          <div className="space-y-2">

          {BLOCKS.filter(b=>!used.includes(b.id)).map(block=>(

            <Draggable key={block.id} block={block}/>

          ))}

          </div>

        </div>

        {/* Ruang aktiviti */}

        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">

          <h1 className="text-xl font-bold mb-6">
          Aktiviti Kawalan Urutan
          </h1>

          <div className="space-y-3">

          {ANSWER.map((_,index)=>(
            <Slot
              key={index}
              id={index}
              block={slots[index]}
            />
          ))}

          </div>

          <div className="flex gap-3 mt-6">

            <button
            onClick={check}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
            Semak Jawapan
            </button>

            <button
            onClick={reset}
            className="flex items-center gap-2 bg-slate-200 px-4 py-2 rounded-lg"
            >
            <RotateCcw size={16}/>
            Reset
            </button>

          </div>

          {score!==null && (
            <div className="mt-6 flex items-center gap-2 text-lg font-semibold">

              <CheckCircle className="text-green-600"/>

              Skor: {score}/7

            </div>
          )}

        </div>

      </div>

    </DndContext>
  )
}