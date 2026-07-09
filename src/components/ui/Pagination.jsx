import getVisiblePages from "../../helpers/getVisiblePages";
import arrowLeft from '../../assets/images/icons/arrow-left.svg';
import arrowRight from '../../assets/images/icons/arrow-right.svg';

export default function Pagination({ page, totalPages, onPageChange }) {
    if (!totalPages || totalPages <= 1) {
        return null;
    }

    const pages = getVisiblePages(page, totalPages);

    return (
        <div className="pagination">
            <button onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1}><img src={arrowLeft} alt="" /></button>

            {pages.map((item, index) =>
                item === "..." ? (
                    <span key={`dots-${index}`}>...</span>
                ) : (
                    <button key={item} className={item === page ? "active" : ""} onClick={() => onPageChange(item)}>{item}</button>
                )
            )}

            <button onClick={() => onPageChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}><img src={arrowRight} alt="" /></button>
        </div>
    );
}