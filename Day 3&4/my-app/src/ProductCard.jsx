function ProductCard({ name, age, image }) {
    return (
        <>

            <div className="div">Hi</div>
            <div className="hi">this is from product component</div>
            <h1>{name}</h1>
            <p>Age: {age}</p>
            <img src={image} width="200" height="200" alt={name} />
        </>
    )
}

export default ProductCard