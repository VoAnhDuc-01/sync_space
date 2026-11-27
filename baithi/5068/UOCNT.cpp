#include<bits/stdc++.h>
using namespace std;
long long n,dem,tong;
void xu_ly(){
	dem=0;
	for(int i=2;i<n;i++){
		if(n%i==0){
			tong=0;
			for(int j=2;j<i;j++){
				if(i%j==0) tong++;
			}
			if(tong==0) dem=dem+i;
		}
	}
	cout<<dem;
}
int main(){
	ios_base::sync_with_stdio();
	cin.tie();
	cout.tie();
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT","w",stdout);
	cin>>n;
	xu_ly();
}
