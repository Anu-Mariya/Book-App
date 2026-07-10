import React from 'react'
import NavigationBar from './NavigationBar'

const ViewBooks = () => {
    return (
        <div>

            <NavigationBar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <div className="row g-3">
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg?utm_source=chatgpt.com" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: The Alchemist</h6>
                                        <h6 class="card-title">Author: Paulo Coelho</h6>
                                        <h6 class="card-title">Price: 399</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?utm_source=chatgpt.com" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: Atomic Habits</h6>
                                        <h6 class="card-title">Author: James Clear</h6>
                                        <h6 class="card-title">Price: 599</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://covers.openlibrary.org/b/isbn/9781612681139-L.jpg?utm_source=chatgpt.com" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: Rich Dad Poor Dad</h6>
                                        <h6 class="card-title">Author: Robert T. Kiyosaki</h6>
                                        <h6 class="card-title">Price: 450</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg?utm_source=chatgpt.com" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: Harry Potter and the Philosopher's Stone</h6>
                                        <h6 class="card-title">Author: J. K. Rowling</h6>
                                        <h6 class="card-title">Price: 699</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg?utm_source=chatgpt.com" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: The Psychology of Money</h6>
                                        <h6 class="card-title">Author: Morgan Housel</h6>
                                        <h6 class="card-title">Price: 549</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="data:image/jpeg;base64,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" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: IT Ends With Us</h6>
                                        <h6 class="card-title">Author: Collen Hoover</h6>
                                        <h6 class="card-title">Price: 399</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHUONJa9WsKn3mlg6oQUsJmzpEvMrwKgYdKjhNDx1pHQ&s=10" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: The Starts with us</h6>
                                        <h6 class="card-title">Author: Collen Hoover</h6>
                                        <h6 class="card-title">Price: 399</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv8HvQgGiaPLeGlRr5_ND9NiK90TC6ka0KbcmCte4Nkw&s=10" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: Daivathinte Charanmar</h6>
                                        <h6 class="card-title">Author: Joseph Annamkutty Jose</h6>
                                        <h6 class="card-title">Price: 399</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkD4WJ2IfqtABFKk6fFMvPod16Kb3idAjeXK6maR2j-g&s=10" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: Its Never Too Late</h6>
                                        <h6 class="card-title">Author: Dalas Clayton</h6>
                                        <h6 class="card-title">Price: 399</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

                                <div class="card">
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj_o_NO-GSMvTkdrnb3N1kPnYOfLiGXZlvbKYhbHdcuQ&s=10" height="300px" class="card-img-top" alt="..." />
                                    <div class="card-body">
                                        <h6 class="card-title">Title: Not All Angels Fly</h6>
                                        <h6 class="card-title">Author: Joseph Annamkutty Jose</h6>
                                        <h6 class="card-title">Price: 399</h6>
                                        <a href="#" class="btn btn-success">Add to cart</a>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default ViewBooks