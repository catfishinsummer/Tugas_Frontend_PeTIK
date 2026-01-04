function Customers({ name, comment,}) {
    return(
        <>
        <ul>
            <li>Name : {name}</li>
            <span>-{comment}</span>
        </ul>
        </>
    )
}

export default Customers;