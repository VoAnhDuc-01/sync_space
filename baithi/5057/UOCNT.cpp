#include <bits/stdc++.h>
using namespace std;
const int inf = 1e5+5;
bool kt(long long n){
	int count = 0;
	if (n<2) return false;
	else{
		for (long long i = 2; i <= sqrt(n); i++)
		if (n%i==0) count++;
	if (count > 0) return false;
	else return true;
	}
}
int main(){
	freopen("UOCNT.inp" , "r" , stdin);
	freopen("UOCNT.out" , "w" , stdout);
	long long a[inf];
	long long s = 0, dem = 0;
	long long n; cin >> n;
	for (int i = 2; i <= n; i++)
		if (n%i == 0 ) {
			a[dem] = i;
			dem++;
		}
	for (int i = 0; i < dem; i++)
		if (kt(a[i])) s+= a[i];
	cout << s;
}
