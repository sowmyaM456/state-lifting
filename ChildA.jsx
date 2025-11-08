export const ChildA = ({ coin, setCoin }) => {
    return (
        <>


            <div className="card p-5 m-5">
                <h5>baahubali coins </h5>
                <button className="btn btn-outline-success" onClick={() => setCoin(coin + 1)}>Add Coins</button>
            </div>

        </>
    )
}



