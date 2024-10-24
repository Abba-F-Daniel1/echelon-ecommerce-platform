import React from 'react'
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa';

const Pagination = ({ onPageChange, data, currentPage, pageSize }) => {   

    const totalPages = Math.ceil(data.length / pageSize);
    const renderPaginationLinks = () => {
        return Array.from({length: totalPages},
            (_, i) => i + 1).map((pageNumber) => (
                <li className={pageNumber === currentPage ? "activerPagination" : ""} key={pageNumber}>
                    <p onClick={() => onPageChange(pageNumber)}>{pageNumber}</p>
                </li>
            ))
    }
    return (
    <div>
        <ul className='pagination my-8 flex-wrap gap-2'>
        <li>
        <button 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1}
        className="border border-[#cccc] text-black p-3">
            <FaChevronLeft />
        </button>
        </li>        
        <div className='flex gap-1'>
            {renderPaginationLinks()}
        </div>
        <li>
        <button 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages}
        className="border border-[#cccc] text-black p-3">
            <FaChevronRight />
        </button>
        </li>   
        </ul>
    </div>
  )
}

export default Pagination