export interface DataStorageProps {
    id: string;
    name: string;
    document: string;
    folder: string;
    upload: string;
    usedStorage: number;
    usedStorageMetric: string;
    totalStorage: number;
    totalStorageMetric: string;
}

// width 330
// height 200

const DataStorage = (props: DataStorageProps) => {

    let storageUsagePercent = (props.usedStorage / props.totalStorage) * 100;

    return (
        <div className="flex flex-nowrap justify-center items-center bg-[url(/images/bg-mobile.png)] h-[667px] w-[375px] min-[1440px]:bg-[url(/images/bg-desktop.png)] min-[1440px]:w-[1440px] min-[1440px]:h-[840px] bg-position-[bottom_right] bg-no-repeat bg-[hsl(229,57%,11%)] font-['Raleway']">
            <div className="flex flex-col flex-nowrap gap-[15px] w-[325px] pb-[40px] min-[1440px]:flex-row min-[1440px]:w-auto min-[1440px]:gap-[30px]" >
                <div className="flex flex-col flex-nowrap gap-[35px] w-[325px] bg-[hsl(228,56%,26%)] p-[40px] rounded-tr-[50%] rounded-tl-2xl rounded-bl-2xl rounded-br-2xl min-[1440px]:w-[350px] min-[1440px]:h-[200px]">
                    <div>
                        <div>
                            <img src="images/logo.svg" alt="" />
                        </div>
                    </div>
                    <div className="flex flex-row flex-nowrap gap-[15px] justify-start">
                        <div className="bg-[hsl(229,57%,11%)] w-[50px] h-[50px] flex justify-center items-center rounded-xl">
                            <a href={props.document}>
                                <img src="images/icon-document.svg" alt="" />
                            </a>
                        </div>
                        <div className="bg-[hsl(229,57%,11%)] w-[50px] h-[50px] flex justify-center items-center rounded-xl">
                            <a href={props.folder}>
                                <img src="images/icon-folder.svg" alt="" />
                            </a>
                        </div>
                        <div className="bg-[hsl(229,57%,11%)] w-[50px] h-[50px] flex justify-center items-center rounded-xl">
                            <a href={props.upload}>
                                <img src="images/icon-upload.svg" alt="" />
                            </a>
                        </div>
                    </div>
                </div>
                {/* 540 × 157 */}
                <div className="flex min-[1440px]:items-end">
                    <div className="flex flex-col flex-nowrap gap-[10px] w-[325px] h-[160px] bg-[hsl(228,56%,26%)] p-[30px] rounded-tr-2xl rounded-tl-2xl rounded-bl-2xl rounded-br-2xl justify-center min-[1440px]:w-[540px] ">
                        <div className="text-[hsl(229,7%,55%)] text-center">
                            You've used <span className="font-bold">{props.usedStorage + " " + props.usedStorageMetric.toUpperCase() + " "}</span>
                            of your storage
                        </div>
                        <div>
                            <div>
                                <div className="bg-[hsl(228,58%,19%)] rounded-4xl p-[3px]">
                                    <div
                                        className="flex flex-row justify-end items-center  bg-linear-to-r from-[hsl(6,100%,80%)] to-[hsl(335,100%,65%)] rounded-4xl h-[14px]"
                                        style={
                                            { width: `${storageUsagePercent}%` } as React.CSSProperties
                                        }
                                    >
                                        <div className="rounded-full bg-white w-[10px] h-[10px] mr-[2px]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col flex-nowrap gap-[20px] relative ">
                            <div className="flex flex-row justify-between items-center">
                                <div className="text-[hsl(229,7%,55%)]">
                                    0 {props.usedStorageMetric.toUpperCase()}
                                </div>
                                <div className="text-[hsl(229,7%,55%)]">
                                    {props.totalStorage} {props.usedStorageMetric.toUpperCase()}
                                </div>
                            </div>
                            <div className="flex flex-col flex-nowrap absolute top-[35px] left-[43px] min-[1440px]:top-[-150px]  min-[1440px]:left-[300px]">
                                <div className="flex flex-row flex-nowrap gap-[10px] justify-center items-center bg-white rounded-2xl min-[1440px]:rounded-br-none w-[180px] h-[75px]">
                                    <div className="text-[hsl(228,56%,26%)]  text-4xl font-bold">
                                        {props.totalStorage - props.usedStorage}
                                    </div>
                                    <div className="text-sm font-bold text-[hsl(229,7%,55%)]">
                                        {(props.totalStorageMetric + " left").toUpperCase()}
                                    </div>
                                </div>
                                <div className="min-[1440px]:absolute min-[1440px]:top-[75px] min-[1440px]:right-0 min-[1440px]:w-[20px] min-[1440px]:h-[20px] min-[1440px]:bg-gradient-to-bl min-[1440px]:from-white from-50% min-[1440px]:to-transparent min-[1440px]:to-50% ">

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataStorage;

// const DataStorageStatic = () => {
//     return (  );
// }

// export { DataStorageStatic };
