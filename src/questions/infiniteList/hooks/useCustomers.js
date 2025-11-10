import { useCallback, useRef, useState } from "react"

export const useCustomers = (customers, containerHeight = "600px", itemHeight = "20px")=>{
   const containerHeightInt = parseInt(containerHeight)
   const itemHeightInt = parseInt(itemHeight)
   const index = Math.floor(containerHeightInt/itemHeightInt)
   const [filteredCustomers, setFilteredCustomers] = useState(customers.slice(0, index))
   const [startIdx, setStartIdx] = useState(0)
   const containerRef = useRef(null)
   const handleScroll = useCallback(()=>{
      const top = containerRef.current.scrollTop
      const start = Math.floor(top/itemHeightInt)
      const end = start + index    
      setFilteredCustomers(customers.slice(start, end))
      setStartIdx(start)
   }, [customers])
   return {filteredCustomers, handleScroll , startIdx, containerRef, top}
}