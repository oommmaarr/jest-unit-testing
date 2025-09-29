export default function Home(...nums) {
  return nums.reduce((prevalue, curvalue) => prevalue + curvalue, 0);
}
