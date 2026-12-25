
#include <iostream>
using namespace std;

int main() {
    int daysWorked[6] = {22, 27, 30, 25, 28, 31};
    int salaries[6];

    for (int i = 0; i < 6; i++) {
        salaries[i] = 3000 + (500 * i);
    }

    cout << "Days Worked\tSalary\n";
    cout << "----------------------\n";

    for (int i = 0; i < 6; i++) {
        cout << daysWorked[i] << "\t\t" << salaries[i] << '\n';
    }

    return 0;
}