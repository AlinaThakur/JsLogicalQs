		let num=153;
		let sum=0;
		let rem;
		let temp=num;
		while(num>0) {
			rem=num%10;
			sum=sum+rem*rem*rem;
			num=Math.floor(num/10);
		}
		if(temp===sum) {
			console.log(temp+" is an Armstrong");
		}else {
			console.log(temp+" is not an Armstrong");
		}
