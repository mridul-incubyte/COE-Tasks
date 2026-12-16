

export default function ContactForm(){

    return(
        <>
            <form>
                <div>
                    <label htmlFor="firstName">FirstName</label>
                    <input id="firstName" type="text" />
                </div>
                <div>
                    <label htmlFor="lastName">LastName</label>
                    <input id="lastName" type="text" />
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" />
                </div>
                <div>
                    <label htmlFor="contact">Contact</label>
                    <input id="contact" type="tel" />
                </div>
                <div>
                    <label htmlFor="dob">Dob</label>
                    <input id="dob" type="date" />
                </div>
                <div>
                    <label htmlFor="message">Message</label>
                    <textarea id="message" />
                </div>
                <button type="submit">submit</button>
            </form>
        </>
    );
}