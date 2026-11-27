	#include<bits/stdc++.h>
	using namespace std;
	ifstream fi("SACH.INP");
	ofstream fo("SACH.OUT");
	int n;
	string s;
	pair<int,int> p;

bool check(pair <int,int> p){
	string a,b;
	for(int i=p.first;i<=p.second;i++){
		a=a+s[i];
		b=s[i]+b;
	}
	if(a==b) return true;
	else return false;
}
	
int main(){
	fi>>s>>n;
	s=" "+s;
	for(int i=0;i<n;i++){
		fi>>p.first>>p.second;
		fo<<check(p)<<endl;
	}
	return 0;
}
