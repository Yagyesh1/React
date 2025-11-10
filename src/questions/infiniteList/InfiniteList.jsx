import { useMemo } from "react"
import { generateCustomers } from "./utils/generateCustomers"
import { useCustomers } from "./hooks/useCustomers"
const totalItem = 10_00_000
export const InfiniteList = ()=>{
  const customers = useMemo(()=> generateCustomers(), [])
  const {filteredCustomers, handleScroll , startIdx, containerRef, top} = useCustomers(customers)
  return (<div className="h-screen w-screen flex justify-between items-center">
       <div className="">
           <h1>Virtualised List</h1>
       <div className="h-[600px] w-[400px] relative overflow-auto" ref={containerRef} onScroll={handleScroll}>
          <div style={{
            height: totalItem*20
          }}/>
          <div style={{
            position: "absolute",
            top: startIdx*20,
            left: 0,
            right: 0,
          }} className={`bg-amber-500 w-full`} >
            {
              filteredCustomers.map((customer)=> <div className="h-[25px] border-b-2 px-[50%]" key={customer}><span>{customer}</span></div>  )
            }
          </div>
       </div>
       </div>
  </div>)
}