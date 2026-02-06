const Footer = () => {
    return (
        <div id="footer" className="bg-gray-800 mt-5 w-full h-fit z-10 flex flex-col items-center justify-center text-gray-200 border-t border-gray-700">
            <div className="bg-gray-950 h-3/6 w-full flex items-center justify-between p-8">
            <h1 className="ml-4">React App</h1>
            <form className="mx-auto flex items-center justify-center">
            <input type="text" placeholder="Enter your email" className="p-2 rounded-md text-black w-[400px]"/>
            <button className="bg-yellow-800 p-2 rounded-md hover:bg-blue-700 transition-all duration-300">Subscribe</button>
            </form>
            </div>
            <div className="flex flex-grow h-3/6 w-full">
                <div className="bg-zinc-500 w-1/4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus voluptates delectus non pariatur. In ea veniam illo itaque, modi accusamus eius quo temporibus provident nam libero officiis cum dolorem laudantium natus porro quod ab, laborum voluptates reprehenderit nemo laboriosam. Quia quo minus odit corrupti quis, iste quibusdam quod perferendis ut voluptate ipsum molestiae libero expedita esse fuga temporibus architecto dolor, neque, maxime saepe? Aliquam voluptate sequi maiores quo adipisci sit, cumque quis sed dolorum debitis dolore tempore aspernatur ab repellat provident blanditiis laboriosam consectetur architecto sunt tempora rerum ducimus! Aperiam qui veritatis voluptate saepe non sunt mollitia enim beatae inventore.</div>
                <div className="bg-zinc-700 w-1/4"></div>
                <div className="bg-red-500 w-1/4"></div>
                <div className="bg-black w-1/4"></div>
            </div>
        </div>
    );
}
export default Footer;