#include<bits/stdc++.h>
using namespace std;
long long n,sum=0;
vector<long long> a;
set<int> s;
bool checknt(long long u){
	if(u>2){
for(int i=2;i<u;i++){
if(u%i!=0) return false;
else return true;	
		}
	}
}
void check(long long u){
	for(int i=2;i*i<=u;i++){
		if(u%i==0 )
		s.insert(i); 
		else continue;
		}
		
		for(auto it: s) {
			sum+=it;
		}
	
cout<<sum;
}

int main() {
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT","w",stdout);
	cin>>n;
	check(n);
	return 0;
}
