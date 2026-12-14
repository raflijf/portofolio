export default  function Logo({className = "size-10"}) {
    return (
        <div className={className}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 667" width="100%" height="100%">          
                <polygon points="505,170 339,227 388,281 320,444 369,496" fill="#ffffff" />            
                <polygon points="510,172 486,232 548,258 453,339 512,385 681,242" fill="#ffffff" />          
                <polygon points="444,347 427,417 513,491 626,489" fill="#ffffff" />
            </svg>
        </div>
    )
}