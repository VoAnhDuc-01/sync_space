	#include<bits/stdc++.h>
	using namespace std;
	ifstream fi("UOCNT.INP");
	ofstream fo("UOCNT.OUT");
	long long n;
	
bool snt(long long s){
	long long m=0;
	for(int i=1;i<=s;i++){
		if(s%i==0 && i!=1 && i!=s) return false;
	}
	return true;
}	
	
long long uoc(long long n){
	long long d=0;
	for(int i=2;i<=n;i++){
		if(n%i==0 && snt(i)){
			d=d+i; 
		} 
	}
	return d;
}	
	
int main(){
	fi>>n;
	fo<<uoc(n);
	return 0;
}	
