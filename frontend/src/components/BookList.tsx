import { useState, useEffect } from 'react';

// Interface defining the structure of a Book object
interface Book {
    bookID: number;
    title: string;
    author: string;
    publisher: string;
    isbn: string;
    classification: string;
    category: string;
    pageCount: number;
    price: number;
}

// Main component for displaying the list of books with pagination and sorting
const BookList: React.FC = () => {
    // State for storing the list of books fetched from the API
    const [books, setBooks] = useState<Book[]>([]);
    // State for the total number of books in the database
    const [total, setTotal] = useState(0);
    // State for the current page number
    const [page, setPage] = useState(1);
    // State for the number of books per page
    const [pageSize, setPageSize] = useState(5);
    // State for sorting option (empty string means no sort, 'Title' means sort by title)
    const [sortBy, setSortBy] = useState('');

    // Function to fetch books from the backend API
    const fetchBooks = async () => {
        const res = await fetch(`http://localhost:5122/books?page=${page}&pageSize=${pageSize}&sortBy=${sortBy}`);
        const data = await res.json();
        setBooks(data.books);
        setTotal(data.total);
    };

    // Effect hook to fetch books whenever page, pageSize, or sortBy changes
    useEffect(() => {
        fetchBooks();
    }, [page, pageSize, sortBy]);

    // Calculate the total number of pages based on total books and page size
    const totalPages = Math.ceil(total / pageSize);

    // Render the component JSX
    return (
        <div>
            {/* Navigation bar at the top */}
            <nav className="navbar">
                <div className="container">
                    <span className="navbar-brand">Bookstore</span>
                </div>
            </nav>
            <div className="container">
                {/* Main heading */}
                <h1>Discover Our Collection</h1>
                {/* Controls for page size and sorting */}
                <div className="controls">
                    <div className="form-group">
                        <label>Books per page:</label>
                        <select className="form-select" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                        </select>
                    </div>
                    <button className="btn btn-primary" onClick={() => setSortBy(sortBy === 'Title' ? '' : 'Title')}>
                        {sortBy === 'Title' ? 'Unsort' : 'Sort by Title'}
                    </button>
                </div>
                {/* Grid of book cards */}
                <div className="row">
                    {books.map(book => (
                        <div key={book.bookID} className="col-md-6 col-lg-4">
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">{book.title}</h5>
                                    <p className="card-text"><strong>Author:</strong> {book.author}</p>
                                    <p className="card-text"><strong>Publisher:</strong> {book.publisher}</p>
                                    <p className="card-text"><strong>ISBN:</strong> {book.isbn}</p>
                                    <p className="card-text"><strong>Classification:</strong> {book.classification}</p>
                                    <p className="card-text"><strong>Category:</strong> {book.category}</p>
                                    <p className="card-text"><strong>Pages:</strong> {book.pageCount}</p>
                                    <p className="card-text"><strong>Price:</strong> ${book.price.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Pagination controls */}
                <nav>
                    <ul className="pagination">
                        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                            <button className="page-link" onClick={() => setPage(page - 1)}>‹</button>
                        </li>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                                <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                            </li>
                        ))}
                        <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                            <button className="page-link" onClick={() => setPage(page + 1)}>›</button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    );
};

export default BookList;