import React,{useState,useEffect} from 'react'
import CustomPieChart from '../Charts/CustomPieChart';

const COLORS=["#875CF5","#FA2C37","#FF6900","#4f39f6"]
const RecentIncomeWithChart=({data,totalIncome})=>{
    const[chartData,setChartData]=useState([]);
    const prepareChartData=()=>{
        const dataArr=data?.map((item)=>({
            name:item?.source,
            amount:Number(item?.amount),
        }));
        setChartData(dataArr);
    };
    useEffect(()=>{
         console.log("Incoming income data:", data);
        prepareChartData();
        
        return ()=>{};
    },[data]);
 return(
    <div className="card">
        <div className="flex items-center justify-between">
            <h5 className="text-lg">Last 60 Days Income</h5>
        </div>
        
        {chartData && chartData.length > 0 ? (
            <CustomPieChart
                data={chartData}
                label="Total Income"
                totalAmount={`$${totalIncome}`}
                showTextAnchor
                colors={COLORS}
            />
        ) : (
            <div className="flex flex-col items-center justify-center h-[380px]">
                <div className="text-center">
                    <p className="text-gray-500 mb-2">No income breakdown available</p>
                    <p className="text-2xl font-bold text-gray-700">${totalIncome}</p>
                    <p className="text-sm text-gray-400 mt-1">Total Income</p>
                </div>
            </div>
        )}
    </div>
)
}
export default RecentIncomeWithChart;