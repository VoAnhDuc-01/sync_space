#include<bits/stdc++.h>
using namespace std;
#define ll long long;
long long n,tong = 0;

bool check(int u){
	if (u % 2 == 0 || u % 3 == 0 || u % 5 == 0 || u % 7 == 0) return false; 
	else return true;
}

bool nguyento(long long u){
	long long k = 0;
	for (long long i = 2;i<=(u/2);i++){
		if (u % i == 0) k = 1;
	}
	if (k == 0) return true;
	else return false;
}


bool uoc(long long u){
	if (n % u == 0) return true;
	else return false;
}
int main(){
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT","w",stdout);
	cin >> n;
	for (long long i = 2;i<=n;i++){
		if (i > 10){
			if (check(i)){
				if (nguyento(i) && uoc(i)) tong = tong + i;
			}
		}else{
			if (nguyento(i) && uoc(i)) tong = tong + i;	
		}
			
	}
	cout << tong;
}
